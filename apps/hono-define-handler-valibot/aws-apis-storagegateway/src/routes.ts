import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GatewayARNSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(50), v.maxCodePoints(500)),
  v.description(
    'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
  ),
)

export type GatewayARN = v.InferOutput<typeof GatewayARNSchema>

export const ActivateGatewayOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.description(
    '<p>Storage Gateway returns the Amazon Resource Name (ARN) of the activated gateway. It is a string made of information such as your account, gateway name, and Amazon Web Services Region. This ARN is used to reference the gateway in other API operations as well as resource-based authorization.</p> <note> <p>For gateways activated prior to September 02, 2015, the gateway ARN contains the gateway name rather than the gateway ID. Changing the name of the gateway has no effect on the gateway ARN.</p> </note>',
  ),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    ],
  }),
)

export type ActivateGatewayOutput = v.InferOutput<typeof ActivateGatewayOutputSchema>

export const ActivationKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type ActivationKey = v.InferOutput<typeof ActivationKeySchema>

export const GatewayNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[ -\.0-\[\]-~]*[!-\.0-\[\]-~][ -\.0-\[\]-~]*$/),
    v.minCodePoints(2),
    v.maxCodePoints(255),
  ),
  v.description('The name you configured for your gateway.'),
)

export type GatewayName = v.InferOutput<typeof GatewayNameSchema>

export const GatewayTimezoneSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(10))

export type GatewayTimezone = v.InferOutput<typeof GatewayTimezoneSchema>

export const RegionIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25))

export type RegionId = v.InferOutput<typeof RegionIdSchema>

export const GatewayTypeSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(20))

export type GatewayType = v.InferOutput<typeof GatewayTypeSchema>

export const TapeDriveTypeSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50))

export type TapeDriveType = v.InferOutput<typeof TapeDriveTypeSchema>

export const MediumChangerTypeSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50))

export type MediumChangerType = v.InferOutput<typeof MediumChangerTypeSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(v.any(), v.description("Tag key. The key can't start with aws:.")),
    ]),
    Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('Value of the tag key.'))]),
  }),
  v.description(
    'A key-value pair that helps you manage, filter, and search for your resource. Allowed characters: letters, white space, and numbers, representable in UTF-8, and the following characters: + - = . _ : /.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.array(TagSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const ActivateGatewayInputSchema = v.pipe(
  v.object({
    ActivationKey: v.intersect([
      ActivationKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Your gateway activation key. You can obtain the activation key by sending an HTTP GET request with redirects enabled to the gateway IP address (port 80). The redirect URL returned in the response provides you the activation key for your gateway in the query string parameter <code>activationKey</code>. It may also include other activation-related parameters, however, these are merely defaults -- the arguments you pass to the <code>ActivateGateway</code> API call determine the actual configuration of your gateway.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/get-activation-key.html">Getting activation key</a> in the <i>Storage Gateway User Guide</i>.</p>',
        ),
      ),
    ]),
    GatewayName: v.intersect([
      GatewayNameSchema,
      v.pipe(v.any(), v.description('The name you configured for your gateway.')),
    ]),
    GatewayTimezone: v.intersect([
      GatewayTimezoneSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates the time zone you want to set for the gateway. The time zone is of the format "GMT-hr:mm" or "GMT+hr:mm". For example, GMT-4:00 indicates the time is 4 hours behind GMT. GMT+2:00 indicates the time is 2 hours ahead of GMT. The time zone is used, for example, for scheduling snapshots and your gateway\'s maintenance schedule.',
        ),
      ),
    ]),
    GatewayRegion: v.intersect([
      RegionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates the Amazon Web Services Region where you want to store your data. The gateway Amazon Web Services Region specified must be the same Amazon Web Services Region as the Amazon Web Services Region in your <code>Host</code> header in the request. For more information about available Amazon Web Services Regions and endpoints for Storage Gateway, see <a href="https://docs.aws.amazon.com/general/latest/gr/sg.html"> Storage Gateway endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>Valid Values: See <a href="https://docs.aws.amazon.com/general/latest/gr/sg.html"> Storage Gateway endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      ),
    ]),
    GatewayType: v.optional(
      v.intersect([
        GatewayTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that defines the type of gateway to activate. The type specified is critical to all later functions of the gateway and cannot be changed after activation. The default value is <code>CACHED</code>.</p> <p>Valid Values: <code>STORED</code> | <code>CACHED</code> | <code>VTL</code> | <code>VTL_SNOW</code> | <code>FILE_S3</code> | <code>FILE_FSX_SMB</code> </p>',
          ),
        ),
      ]),
    ),
    TapeDriveType: v.optional(
      v.intersect([
        TapeDriveTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value that indicates the type of tape drive to use for tape gateway. This field is optional.</p> <p>Valid Values: <code>IBM-ULT3580-TD5</code> </p>',
          ),
        ),
      ]),
    ),
    MediumChangerType: v.optional(
      v.intersect([
        MediumChangerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value that indicates the type of medium changer to use for tape gateway. This field is optional.</p> <p>Valid Values: <code>STK-L700</code> | <code>AWS-Gateway-VTL</code> | <code>IBM-03584L32-0402</code> </p>',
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
            "<p>A list of up to 50 tags that you can assign to the gateway. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers that can be represented in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256 characters.</p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>ActivateGatewayInput$ActivationKey</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayName</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayRegion</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayTimezone</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$MediumChangerType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$TapeDriveType</a> </p> </li> </ul>',
  ),
)

export type ActivateGatewayInput = v.InferOutput<typeof ActivateGatewayInputSchema>

export const InvalidGatewayRequestExceptionSchema = v.any()

export type InvalidGatewayRequestException = v.InferOutput<
  typeof InvalidGatewayRequestExceptionSchema
>

export const InternalServerErrorSchema = v.any()

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const AddCacheOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  }),
)

export type AddCacheOutput = v.InferOutput<typeof AddCacheOutputSchema>

export const DiskIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300))

export type DiskId = v.InferOutput<typeof DiskIdSchema>

export const DiskIdsSchema = v.array(DiskIdSchema)

export type DiskIds = v.InferOutput<typeof DiskIdsSchema>

export const AddCacheInputSchema = v.object({
  GatewayARN: GatewayARNSchema,
  DiskIds: v.intersect([
    DiskIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
      ),
    ),
  ]),
})

export type AddCacheInput = v.InferOutput<typeof AddCacheInputSchema>

export const ResourceARNSchema = v.pipe(v.string(), v.minCodePoints(50), v.maxCodePoints(500))

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const AddTagsToResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the resource you want to add tags to.'),
        ),
      ]),
    }),
  ),
  v.description('AddTagsToResourceOutput'),
  v.metadata({
    examples: [
      { ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    ],
  }),
)

export type AddTagsToResourceOutput = v.InferOutput<typeof AddTagsToResourceOutputSchema>

export const AddTagsToResourceInputSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the resource you want to add tags to.'),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The key-value pair that represents the tag you want to add to the resource. The value can be an empty string.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        ),
      ),
    ]),
  }),
  v.description('AddTagsToResourceInput'),
)

export type AddTagsToResourceInput = v.InferOutput<typeof AddTagsToResourceInputSchema>

export const AddUploadBufferOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  }),
)

export type AddUploadBufferOutput = v.InferOutput<typeof AddUploadBufferOutputSchema>

export const AddUploadBufferInputSchema = v.object({
  GatewayARN: GatewayARNSchema,
  DiskIds: v.intersect([
    DiskIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
      ),
    ),
  ]),
})

export type AddUploadBufferInput = v.InferOutput<typeof AddUploadBufferInputSchema>

export const AddWorkingStorageOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway for which working storage was configured.',
  ),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  }),
)

export type AddWorkingStorageOutput = v.InferOutput<typeof AddWorkingStorageOutputSchema>

export const AddWorkingStorageInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    DiskIds: v.intersect([
      DiskIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>AddWorkingStorageInput$DiskIds</a> </p> </li> </ul>',
  ),
)

export type AddWorkingStorageInput = v.InferOutput<typeof AddWorkingStorageInputSchema>

export const TapeARNSchema = v.pipe(
  v.string(),
  v.regex(/^arn:(aws|aws-cn|aws-us-gov):storagegateway:[a-z\-0-9]+:[0-9]+:tape\/[0-9A-Z]{5,16}$/),
  v.minCodePoints(50),
  v.maxCodePoints(500),
)

export type TapeARN = v.InferOutput<typeof TapeARNSchema>

export const AssignTapePoolOutputSchema = v.partial(
  v.object({
    TapeARN: v.intersect([
      TapeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique Amazon Resource Names (ARN) of the virtual tape that was added to the tape pool.',
        ),
      ),
    ]),
  }),
)

export type AssignTapePoolOutput = v.InferOutput<typeof AssignTapePoolOutputSchema>

export const PoolIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type PoolId = v.InferOutput<typeof PoolIdSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const AssignTapePoolInputSchema = v.object({
  TapeARN: v.intersect([
    TapeARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique Amazon Resource Name (ARN) of the virtual tape that you want to add to the tape pool.',
      ),
    ),
  ]),
  PoolId: v.intersect([
    PoolIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
      ),
    ),
  ]),
  BypassGovernanceRetention: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Set permissions to bypass governance retention. If the lock type of the archived tape is <code>Governance</code>, the tape's archived age is not older than <code>RetentionLockInDays</code>, and the user does not already have <code>BypassGovernanceRetention</code>, setting this to TRUE enables the user to bypass the retention lock. This parameter is set to true by default for calls from the console.</p> <p>Valid values: <code>TRUE</code> | <code>FALSE</code> </p>",
        ),
      ),
    ]),
  ),
})

export type AssignTapePoolInput = v.InferOutput<typeof AssignTapePoolInputSchema>

export const FileSystemAssociationARNSchema = v.pipe(
  v.string(),
  v.minCodePoints(50),
  v.maxCodePoints(500),
)

export type FileSystemAssociationARN = v.InferOutput<typeof FileSystemAssociationARNSchema>

export const AssociateFileSystemOutputSchema = v.partial(
  v.object({
    FileSystemAssociationARN: v.intersect([
      FileSystemAssociationARNSchema,
      v.pipe(v.any(), v.description('The ARN of the newly created file system association.')),
    ]),
  }),
)

export type AssociateFileSystemOutput = v.InferOutput<typeof AssociateFileSystemOutputSchema>

export const DomainUserNameSchema = v.pipe(
  v.string(),
  v.regex(/^\w[\w\.\- ]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type DomainUserName = v.InferOutput<typeof DomainUserNameSchema>

export const DomainUserPasswordSchema = v.pipe(
  v.string(),
  v.regex(/^[ -~]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type DomainUserPassword = v.InferOutput<typeof DomainUserPasswordSchema>

export const ClientTokenSchema = v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const FileSystemLocationARNSchema = v.pipe(
  v.string(),
  v.minCodePoints(8),
  v.maxCodePoints(512),
)

export type FileSystemLocationARN = v.InferOutput<typeof FileSystemLocationARNSchema>

export const AuditDestinationARNSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type AuditDestinationARN = v.InferOutput<typeof AuditDestinationARNSchema>

export const CacheStaleTimeoutInSecondsSchema = v.pipe(v.number(), v.integer())

export type CacheStaleTimeoutInSeconds = v.InferOutput<typeof CacheStaleTimeoutInSecondsSchema>

export const CacheAttributesSchema = v.pipe(
  v.partial(
    v.object({
      CacheStaleTimeoutInSeconds: v.intersect([
        CacheStaleTimeoutInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Refreshes a file share's cache by using Time To Live (TTL). TTL is the length of time since the last refresh after which access to the directory would cause the file gateway to first refresh that directory's contents from the Amazon S3 bucket or Amazon FSx file system. The TTL duration is in seconds.</p> <p>Valid Values:0, 300 to 2,592,000 seconds (5 minutes to 30 days)</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('The refresh cache information for the file share or FSx file systems.'),
)

export type CacheAttributes = v.InferOutput<typeof CacheAttributesSchema>

export const IPV4AddressSchema = v.pipe(
  v.string(),
  v.regex(/^((25[0-5]|(2[0-4]|1[0-9]|[1-9]|)[0-9])(\.(?!$)|$)){4}/),
  v.minCodePoints(7),
  v.maxCodePoints(15),
)

export type IPV4Address = v.InferOutput<typeof IPV4AddressSchema>

export const IpAddressListSchema = v.pipe(
  v.array(IPV4AddressSchema),
  v.minLength(0),
  v.maxLength(1),
)

export type IpAddressList = v.InferOutput<typeof IpAddressListSchema>

export const EndpointNetworkConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      IpAddresses: v.intersect([
        IpAddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of gateway IP addresses on which the associated Amazon FSx file system is available.</p> <note> <p>If multiple file systems are associated with this gateway, this field is required.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies network configuration information for the gateway associated with the Amazon FSx file system.',
  ),
)

export type EndpointNetworkConfiguration = v.InferOutput<typeof EndpointNetworkConfigurationSchema>

export const AssociateFileSystemInputSchema = v.object({
  UserName: v.intersect([
    DomainUserNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The user name of the user credential that has permission to access the root share D$ of the Amazon FSx file system. The user account must belong to the Amazon FSx delegated admin user group.',
      ),
    ),
  ]),
  Password: v.intersect([
    DomainUserPasswordSchema,
    v.pipe(v.any(), v.description('The password of the user credential.')),
  ]),
  ClientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique string value that you supply that is used by the FSx File Gateway to ensure idempotent file system association creation.',
      ),
    ),
  ]),
  GatewayARN: GatewayARNSchema,
  LocationARN: v.intersect([
    FileSystemLocationARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Amazon FSx file system to associate with the FSx File Gateway.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of up to 50 tags that can be assigned to the file system association. Each tag is a key-value pair.',
        ),
      ),
    ]),
  ),
  AuditDestinationARN: v.optional(
    v.intersect([
      AuditDestinationARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the storage used for the audit logs.'),
      ),
    ]),
  ),
  CacheAttributes: v.optional(CacheAttributesSchema),
  EndpointNetworkConfiguration: v.optional(
    v.intersect([
      EndpointNetworkConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the network configuration information for the gateway associated with the Amazon FSx file system.</p> <note> <p>If multiple file systems are associated with this gateway, this parameter's <code>IpAddresses</code> field is required.</p> </note>",
        ),
      ),
    ]),
  ),
})

export type AssociateFileSystemInput = v.InferOutput<typeof AssociateFileSystemInputSchema>

export const VolumeARNSchema = v.pipe(v.string(), v.minCodePoints(50), v.maxCodePoints(500))

export type VolumeARN = v.InferOutput<typeof VolumeARNSchema>

export const TargetARNSchema = v.pipe(v.string(), v.minCodePoints(50), v.maxCodePoints(800))

export type TargetARN = v.InferOutput<typeof TargetARNSchema>

export const AttachVolumeOutputSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the volume that was attached to the gateway.',
          ),
        ),
      ]),
      TargetARN: v.intersect([
        TargetARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name for the initiator that was used to connect to the target.',
          ),
        ),
      ]),
    }),
  ),
  v.description('AttachVolumeOutput'),
)

export type AttachVolumeOutput = v.InferOutput<typeof AttachVolumeOutputSchema>

export const TargetNameSchema = v.pipe(
  v.string(),
  v.regex(/^[-\.;a-z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type TargetName = v.InferOutput<typeof TargetNameSchema>

export const NetworkInterfaceIdSchema = v.pipe(
  v.string(),
  v.regex(/\A(25[0-5]|2[0-4]\d|[0-1]?\d?\d)(\.(25[0-5]|2[0-4]\d|[0-1]?\d?\d)){3}\z/),
)

export type NetworkInterfaceId = v.InferOutput<typeof NetworkInterfaceIdSchema>

export const AttachVolumeInputSchema = v.pipe(
  v.object({
    GatewayARN: v.intersect([
      GatewayARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the gateway that you want to attach the volume to.',
        ),
      ),
    ]),
    TargetName: v.optional(
      v.intersect([
        TargetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
          ),
        ),
      ]),
    ),
    VolumeARN: v.intersect([
      VolumeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the volume to attach to the specified gateway.',
        ),
      ),
    ]),
    NetworkInterfaceId: v.intersect([
      NetworkInterfaceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
        ),
      ),
    ]),
    DiskId: v.optional(
      v.intersect([
        DiskIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique device ID or other distinguishing data that identifies the local disk used to create the volume. This value is only required when you are attaching a stored volume.',
          ),
        ),
      ]),
    ),
  }),
  v.description('AttachVolumeInput'),
)

export type AttachVolumeInput = v.InferOutput<typeof AttachVolumeInputSchema>

export const CancelArchivalOutputSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the virtual tape for which archiving was canceled.',
          ),
        ),
      ]),
    }),
  ),
  v.description('CancelArchivalOutput'),
  v.metadata({
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/AMZN01A2A4' }],
  }),
)

export type CancelArchivalOutput = v.InferOutput<typeof CancelArchivalOutputSchema>

export const CancelArchivalInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    TapeARN: v.intersect([
      TapeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the virtual tape you want to cancel archiving for.',
        ),
      ),
    ]),
  }),
  v.description('CancelArchivalInput'),
)

export type CancelArchivalInput = v.InferOutput<typeof CancelArchivalInputSchema>

export const CancelRetrievalOutputSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the virtual tape for which retrieval was canceled.',
          ),
        ),
      ]),
    }),
  ),
  v.description('CancelRetrievalOutput'),
  v.metadata({
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/AMZN01A2A4' }],
  }),
)

export type CancelRetrievalOutput = v.InferOutput<typeof CancelRetrievalOutputSchema>

export const CancelRetrievalInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    TapeARN: v.intersect([
      TapeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the virtual tape you want to cancel retrieval for.',
        ),
      ),
    ]),
  }),
  v.description('CancelRetrievalInput'),
)

export type CancelRetrievalInput = v.InferOutput<typeof CancelRetrievalInputSchema>

export const CreateCachediSCSIVolumeOutputSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the configured volume.')),
      ]),
      TargetARN: v.intersect([
        TargetARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name that initiators can use to connect to the target.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  }),
)

export type CreateCachediSCSIVolumeOutput = v.InferOutput<
  typeof CreateCachediSCSIVolumeOutputSchema
>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const SnapshotIdSchema = v.pipe(
  v.string(),
  v.regex(/\Asnap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})\z/),
)

export type SnapshotId = v.InferOutput<typeof SnapshotIdSchema>

export const Boolean2Schema = v.boolean()

export type Boolean2 = v.InferOutput<typeof Boolean2Schema>

export const KMSKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(^arn:(aws|aws-cn|aws-us-gov):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\/(\S+)$)|(^alias\/(\S+)$)/,
    ),
    v.minCodePoints(7),
    v.maxCodePoints(2048),
  ),
  v.description(
    'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
  ),
)

export type KMSKey = v.InferOutput<typeof KMSKeySchema>

export const CreateCachediSCSIVolumeInputSchema = v.object({
  GatewayARN: GatewayARNSchema,
  VolumeSizeInBytes: v.intersect([
    LongSchema,
    v.pipe(v.any(), v.description('The size of the volume in bytes.')),
  ]),
  SnapshotId: v.optional(
    v.intersect([
      SnapshotIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The snapshot ID (e.g. "snap-1122aabb") of the snapshot to restore as the new cached volume. Specify this field if you want to create the iSCSI storage volume from a snapshot; otherwise, do not include this field. To list snapshots for your account use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.',
        ),
      ),
    ]),
  ),
  TargetName: v.intersect([
    TargetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
      ),
    ),
  ]),
  SourceVolumeARN: v.optional(
    v.intersect([
      VolumeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ARN for an existing volume. Specifying this ARN makes the new volume into an exact copy of the specified existing volume's latest recovery point. The <code>VolumeSizeInBytes</code> value for this new volume must be equal to or larger than the size of the existing volume, in bytes.",
        ),
      ),
    ]),
  ),
  NetworkInterfaceId: v.intersect([
    NetworkInterfaceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
      ),
    ),
  ]),
  ClientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier that you use to retry a request. If you retry a request, use the same <code>ClientToken</code> you specified in the initial request.',
      ),
    ),
  ]),
  KMSEncrypted: v.optional(
    v.intersect([
      Boolean2Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        ),
      ),
    ]),
  ),
  KMSKey: v.optional(
    v.intersect([
      KMSKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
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
          "<p>A list of up to 50 tags that you can assign to a cached volume. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers that you can represent in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256 characters.</p> </note>",
        ),
      ),
    ]),
  ),
})

export type CreateCachediSCSIVolumeInput = v.InferOutput<typeof CreateCachediSCSIVolumeInputSchema>

export const FileShareARNSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(50), v.maxCodePoints(500)),
  v.description('The Amazon Resource Name (ARN) of the file share.'),
)

export type FileShareARN = v.InferOutput<typeof FileShareARNSchema>

export const CreateNFSFileShareOutputSchema = v.pipe(
  v.partial(
    v.object({
      FileShareARN: v.intersect([
        FileShareARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the newly created file share.'),
        ),
      ]),
    }),
  ),
  v.description('CreateNFSFileShareOutput'),
)

export type CreateNFSFileShareOutput = v.InferOutput<typeof CreateNFSFileShareOutputSchema>

export const PermissionModeSchema = v.pipe(
  v.string(),
  v.regex(/^[0-7]{4}$/),
  v.minCodePoints(1),
  v.maxCodePoints(4),
)

export type PermissionMode = v.InferOutput<typeof PermissionModeSchema>

export const PermissionIdSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(4294967294),
)

export type PermissionId = v.InferOutput<typeof PermissionIdSchema>

export const NFSFileShareDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      FileMode: v.intersect([
        PermissionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Unix file mode in the form "nnnn". For example, <code>0666</code> represents the default file mode inside the file share. The default value is <code>0666</code>.',
          ),
        ),
      ]),
      DirectoryMode: v.intersect([
        PermissionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Unix directory mode in the form "nnnn". For example, <code>0666</code> represents the default access mode for all directories inside the file share. The default value is <code>0777</code>.',
          ),
        ),
      ]),
      GroupId: v.intersect([
        PermissionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default group ID for the file share (unless the files have another group ID specified). The default value is <code>nfsnobody</code>.',
          ),
        ),
      ]),
      OwnerId: v.intersect([
        PermissionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default owner ID for files in the file share (unless the files have another owner ID specified). The default value is <code>nfsnobody</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Describes Network File System (NFS) file share default values. Files and folders stored as Amazon S3 objects in S3 buckets don't, by default, have Unix file permissions assigned to them. Upon discovery in an S3 bucket by Storage Gateway, the S3 objects that represent files and folders are assigned these default Unix permissions. This operation is only supported for S3 File Gateways.",
  ),
)

export type NFSFileShareDefaults = v.InferOutput<typeof NFSFileShareDefaultsSchema>

export const RoleSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:(aws|aws-cn|aws-us-gov):iam::([0-9]+):role\/(\S+)$/),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.description(
    'The ARN of the IAM role that an S3 File Gateway assumes when it accesses the underlying storage.',
  ),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const LocationARNSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(16), v.maxCodePoints(1400)),
  v.description(
    '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
  ),
)

export type LocationARN = v.InferOutput<typeof LocationARNSchema>

export const StorageClassSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)),
  v.description('<p/>'),
)

export type StorageClass = v.InferOutput<typeof StorageClassSchema>

export const ObjectACLSchema = v.pipe(
  v.picklist([
    'private',
    'public-read',
    'public-read-write',
    'authenticated-read',
    'bucket-owner-read',
    'bucket-owner-full-control',
    'aws-exec-read',
  ]),
  v.description(
    'A value that sets the access control list (ACL) permission for objects in the S3 bucket that an S3 File Gateway puts objects into. The default value is <code>private</code>.',
  ),
)

export type ObjectACL = v.InferOutput<typeof ObjectACLSchema>

export const IPV4AddressCIDRSchema = v.pipe(
  v.string(),
  v.regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/([0-9]|[1-2][0-9]|3[0-2]))?$/,
  ),
)

export type IPV4AddressCIDR = v.InferOutput<typeof IPV4AddressCIDRSchema>

export const FileShareClientListSchema = v.pipe(
  v.pipe(v.array(IPV4AddressCIDRSchema), v.minLength(1), v.maxLength(100)),
  v.description(
    'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
  ),
)

export type FileShareClientList = v.InferOutput<typeof FileShareClientListSchema>

export const SquashSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(15)),
  v.description(
    '<p>The user mapped to anonymous user. Valid options are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
  ),
)

export type Squash = v.InferOutput<typeof SquashSchema>

export const FileShareNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type FileShareName = v.InferOutput<typeof FileShareNameSchema>

export const NotificationPolicySchema = v.pipe(
  v.string(),
  v.regex(/^\{[\w\s:\{\}\[\]"]*}$/),
  v.minCodePoints(2),
  v.maxCodePoints(100),
)

export type NotificationPolicy = v.InferOutput<typeof NotificationPolicySchema>

export const DNSHostNameSchema = v.pipe(
  v.string(),
  v.regex(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type DNSHostName = v.InferOutput<typeof DNSHostNameSchema>

export const CreateNFSFileShareInputSchema = v.pipe(
  v.object({
    ClientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique string value that you supply that is used by S3 File Gateway to ensure idempotent file share creation.',
        ),
      ),
    ]),
    NFSFileShareDefaults: v.optional(
      v.intersect([
        NFSFileShareDefaultsSchema,
        v.pipe(v.any(), v.description('File share default values. Optional.')),
      ]),
    ),
    GatewayARN: v.intersect([
      GatewayARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the S3 File Gateway on which you want to create a file share.',
        ),
      ),
    ]),
    KMSEncrypted: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    KMSKey: v.optional(
      v.intersect([
        KMSKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          ),
        ),
      ]),
    ),
    Role: v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Identity and Access Management (IAM) role that an S3 File Gateway assumes when it accesses the underlying storage.',
        ),
      ),
    ]),
    LocationARN: v.intersect([
      LocationARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
        ),
      ),
    ]),
    DefaultStorageClass: v.optional(
      v.intersect([
        StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          ),
        ),
      ]),
    ),
    ObjectACL: v.optional(
      v.intersect([
        ObjectACLSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
          ),
        ),
      ]),
    ),
    ClientList: v.optional(
      v.intersect([
        FileShareClientListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
          ),
        ),
      ]),
    ),
    Squash: v.optional(
      v.intersect([
        SquashSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that maps a user to anonymous user.</p> <p>Valid values are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ReadOnly: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    GuessMIMETypeEnabled: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    RequesterPays: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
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
            "<p>A list of up to 50 tags that can be assigned to the NFS file share. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          ),
        ),
      ]),
    ),
    FileShareName: v.optional(
      v.intersect([
        FileShareNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          ),
        ),
      ]),
    ),
    CacheAttributes: v.optional(
      v.intersect([
        CacheAttributesSchema,
        v.pipe(v.any(), v.description('Specifies refresh cache information for the file share.')),
      ]),
    ),
    NotificationPolicy: v.optional(
      v.intersect([
        NotificationPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          ),
        ),
      ]),
    ),
    VPCEndpointDNSName: v.optional(
      v.intersect([
        DNSHostNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the DNS name for the VPC endpoint that the NFS file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          ),
        ),
      ]),
    ),
    BucketRegion: v.optional(
      v.intersect([
        RegionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Region of the S3 bucket where the NFS file share stores files.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          ),
        ),
      ]),
    ),
    AuditDestinationARN: v.optional(
      v.intersect([
        AuditDestinationARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
        ),
      ]),
    ),
  }),
  v.description('CreateNFSFileShareInput'),
)

export type CreateNFSFileShareInput = v.InferOutput<typeof CreateNFSFileShareInputSchema>

export const CreateSMBFileShareOutputSchema = v.pipe(
  v.partial(
    v.object({
      FileShareARN: v.intersect([
        FileShareARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the newly created file share.'),
        ),
      ]),
    }),
  ),
  v.description('CreateSMBFileShareOutput'),
)

export type CreateSMBFileShareOutput = v.InferOutput<typeof CreateSMBFileShareOutputSchema>

export const UserListUserSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type UserListUser = v.InferOutput<typeof UserListUserSchema>

export const UserListSchema = v.pipe(v.array(UserListUserSchema), v.minLength(0), v.maxLength(100))

export type UserList = v.InferOutput<typeof UserListSchema>

export const AuthenticationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(15)),
  v.description(
    '<p>The authentication method of the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>',
  ),
)

export type Authentication = v.InferOutput<typeof AuthenticationSchema>

export const CaseSensitivitySchema = v.picklist(['ClientSpecified', 'CaseSensitive'])

export type CaseSensitivity = v.InferOutput<typeof CaseSensitivitySchema>

export const CreateSMBFileShareInputSchema = v.pipe(
  v.object({
    ClientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique string value that you supply that is used by S3 File Gateway to ensure idempotent file share creation.',
        ),
      ),
    ]),
    GatewayARN: v.intersect([
      GatewayARNSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the S3 File Gateway on which you want to create a file share.'),
      ),
    ]),
    KMSEncrypted: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    KMSKey: v.optional(
      v.intersect([
        KMSKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          ),
        ),
      ]),
    ),
    Role: v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Identity and Access Management (IAM) role that an S3 File Gateway assumes when it accesses the underlying storage.',
        ),
      ),
    ]),
    LocationARN: v.intersect([
      LocationARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
        ),
      ),
    ]),
    DefaultStorageClass: v.optional(
      v.intersect([
        StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          ),
        ),
      ]),
    ),
    ObjectACL: v.optional(
      v.intersect([
        ObjectACLSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
          ),
        ),
      ]),
    ),
    ReadOnly: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    GuessMIMETypeEnabled: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    RequesterPays: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    SMBACLEnabled: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set this value to <code>true</code> to enable access control list (ACL) on the SMB file share. Set it to <code>false</code> to map file and directory permissions to the POSIX permissions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    AccessBasedEnumeration: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            'The files and folders on this share will only be visible to users with read access.',
          ),
        ),
      ]),
    ),
    AdminUserList: v.optional(
      v.intersect([
        UserListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of users or groups in the Active Directory that will be granted administrator privileges on the file share. These users can do all file operations as the super-user. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>.</p> <important> <p>Use this option very carefully, because any user in this list can do anything they like on the file share, regardless of file permissions.</p> </important>',
          ),
        ),
      ]),
    ),
    ValidUserList: v.optional(
      v.intersect([
        UserListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of users or groups in the Active Directory that are allowed to access the file <a href=""/> share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          ),
        ),
      ]),
    ),
    InvalidUserList: v.optional(
      v.intersect([
        UserListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          ),
        ),
      ]),
    ),
    AuditDestinationARN: v.optional(
      v.intersect([
        AuditDestinationARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
        ),
      ]),
    ),
    Authentication: v.optional(
      v.intersect([
        AuthenticationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The authentication method that users use to access the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>',
          ),
        ),
      ]),
    ),
    CaseSensitivity: v.optional(
      v.intersect([
        CaseSensitivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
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
            "<p>A list of up to 50 tags that can be assigned to the NFS file share. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          ),
        ),
      ]),
    ),
    FileShareName: v.optional(
      v.intersect([
        FileShareNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          ),
        ),
      ]),
    ),
    CacheAttributes: v.optional(
      v.intersect([
        CacheAttributesSchema,
        v.pipe(v.any(), v.description('Specifies refresh cache information for the file share.')),
      ]),
    ),
    NotificationPolicy: v.optional(
      v.intersect([
        NotificationPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          ),
        ),
      ]),
    ),
    VPCEndpointDNSName: v.optional(
      v.intersect([
        DNSHostNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the DNS name for the VPC endpoint that the SMB file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          ),
        ),
      ]),
    ),
    BucketRegion: v.optional(
      v.intersect([
        RegionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Region of the S3 bucket where the SMB file share stores files.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          ),
        ),
      ]),
    ),
    OplocksEnabled: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('CreateSMBFileShareInput'),
)

export type CreateSMBFileShareInput = v.InferOutput<typeof CreateSMBFileShareInputSchema>

export const CreateSnapshotOutputSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the volume of which the snapshot was taken.',
          ),
        ),
      ]),
      SnapshotId: v.intersect([
        SnapshotIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The snapshot ID that is used to refer to the snapshot in future operations such as describing snapshots (Amazon Elastic Compute Cloud API <code>DescribeSnapshots</code>) or creating a volume from a snapshot (<a>CreateStorediSCSIVolume</a>).',
          ),
        ),
      ]),
    }),
  ),
  v.description('A JSON object containing the following fields:'),
  v.metadata({
    examples: [
      {
        SnapshotId: 'snap-78e22663',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  }),
)

export type CreateSnapshotOutput = v.InferOutput<typeof CreateSnapshotOutputSchema>

export const SnapshotDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type SnapshotDescription = v.InferOutput<typeof SnapshotDescriptionSchema>

export const CreateSnapshotInputSchema = v.pipe(
  v.object({
    VolumeARN: v.intersect([
      VolumeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
        ),
      ),
    ]),
    SnapshotDescription: v.intersect([
      SnapshotDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Textual description of the snapshot that appears in the Amazon EC2 console, Elastic Block Store snapshots panel in the <b>Description</b> field, and in the Storage Gateway snapshot <b>Details</b> pane, <b>Description</b> field.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateSnapshotInput$SnapshotDescription</a> </p> </li> <li> <p> <a>CreateSnapshotInput$VolumeARN</a> </p> </li> </ul>',
  ),
)

export type CreateSnapshotInput = v.InferOutput<typeof CreateSnapshotInputSchema>

export const ServiceUnavailableErrorSchema = v.any()

export type ServiceUnavailableError = v.InferOutput<typeof ServiceUnavailableErrorSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const CreateSnapshotFromVolumeRecoveryPointOutputSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotId: v.intersect([
        SnapshotIdSchema,
        v.pipe(v.any(), v.description('The ID of the snapshot.')),
      ]),
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
          ),
        ),
      ]),
      VolumeRecoveryPointTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the volume was created from the recovery point.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        SnapshotId: 'snap-78e22663',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
        VolumeRecoveryPointTime: '2017-06-30T10:10:10.000Z',
      },
    ],
  }),
)

export type CreateSnapshotFromVolumeRecoveryPointOutput = v.InferOutput<
  typeof CreateSnapshotFromVolumeRecoveryPointOutputSchema
>

export const CreateSnapshotFromVolumeRecoveryPointInputSchema = v.object({
  VolumeARN: v.intersect([
    VolumeARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
      ),
    ),
  ]),
  SnapshotDescription: v.intersect([
    SnapshotDescriptionSchema,
    v.pipe(
      v.any(),
      v.description(
        'Textual description of the snapshot that appears in the Amazon EC2 console, Elastic Block Store snapshots panel in the <b>Description</b> field, and in the Storage Gateway snapshot <b>Details</b> pane, <b>Description</b> field.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        ),
      ),
    ]),
  ),
})

export type CreateSnapshotFromVolumeRecoveryPointInput = v.InferOutput<
  typeof CreateSnapshotFromVolumeRecoveryPointInputSchema
>

export const CreateStorediSCSIVolumeOutputSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the configured volume.')),
      ]),
      VolumeSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size of the volume in bytes.')),
      ]),
      TargetARN: v.intersect([
        TargetARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name that initiators can use to connect to the target.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A JSON object containing the following fields:'),
  v.metadata({
    examples: [
      {
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
        VolumeSizeInBytes: 1099511627776,
      },
    ],
  }),
)

export type CreateStorediSCSIVolumeOutput = v.InferOutput<
  typeof CreateStorediSCSIVolumeOutputSchema
>

export const CreateStorediSCSIVolumeInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    DiskId: v.intersect([
      DiskIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the gateway local disk that is configured as a stored volume. Use <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/API_ListLocalDisks.html">ListLocalDisks</a> to list disk IDs for a gateway.',
        ),
      ),
    ]),
    SnapshotId: v.optional(
      v.intersect([
        SnapshotIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The snapshot ID (e.g., "snap-1122aabb") of the snapshot to restore as the new stored volume. Specify this field if you want to create the iSCSI storage volume from a snapshot; otherwise, do not include this field. To list snapshots for your account use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.',
          ),
        ),
      ]),
    ),
    PreserveExistingData: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Set to <code>true</code> if you want to preserve the data on the local disk. Otherwise, set to <code>false</code> to create an empty volume.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        ),
      ),
    ]),
    TargetName: v.intersect([
      TargetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
        ),
      ),
    ]),
    NetworkInterfaceId: v.intersect([
      NetworkInterfaceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
        ),
      ),
    ]),
    KMSEncrypted: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    KMSKey: v.optional(
      v.intersect([
        KMSKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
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
            "<p>A list of up to 50 tags that can be assigned to a stored volume. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateStorediSCSIVolumeInput$DiskId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$NetworkInterfaceId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$PreserveExistingData</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$SnapshotId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$TargetName</a> </p> </li> </ul>',
  ),
)

export type CreateStorediSCSIVolumeInput = v.InferOutput<typeof CreateStorediSCSIVolumeInputSchema>

export const PoolARNSchema = v.pipe(v.string(), v.minCodePoints(50), v.maxCodePoints(500))

export type PoolARN = v.InferOutput<typeof PoolARNSchema>

export const CreateTapePoolOutputSchema = v.partial(
  v.object({
    PoolARN: v.intersect([
      PoolARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique Amazon Resource Name (ARN) that represents the custom tape pool. Use the <a>ListTapePools</a> operation to return a list of tape pools for your account and Amazon Web Services Region.',
        ),
      ),
    ]),
  }),
)

export type CreateTapePoolOutput = v.InferOutput<typeof CreateTapePoolOutputSchema>

export const PoolNameSchema = v.pipe(
  v.string(),
  v.regex(/^[ -\.0-\[\]-~]*[!-\.0-\[\]-~][ -\.0-\[\]-~]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type PoolName = v.InferOutput<typeof PoolNameSchema>

export const TapeStorageClassSchema = v.picklist(['DEEP_ARCHIVE', 'GLACIER'])

export type TapeStorageClass = v.InferOutput<typeof TapeStorageClassSchema>

export const RetentionLockTypeSchema = v.picklist(['COMPLIANCE', 'GOVERNANCE', 'NONE'])

export type RetentionLockType = v.InferOutput<typeof RetentionLockTypeSchema>

export const RetentionLockTimeInDaysSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(36500),
)

export type RetentionLockTimeInDays = v.InferOutput<typeof RetentionLockTimeInDaysSchema>

export const CreateTapePoolInputSchema = v.object({
  PoolName: v.intersect([
    PoolNameSchema,
    v.pipe(v.any(), v.description('The name of the new custom tape pool.')),
  ]),
  StorageClass: v.intersect([
    TapeStorageClassSchema,
    v.pipe(
      v.any(),
      v.description(
        'The storage class that is associated with the new custom pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
      ),
    ),
  ]),
  RetentionLockType: v.optional(
    v.intersect([
      RetentionLockTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tape retention lock can be configured in two modes. When configured in governance mode, Amazon Web Services accounts with specific IAM permissions are authorized to remove the tape retention lock from archived virtual tapes. When configured in compliance mode, the tape retention lock cannot be removed by any user, including the root Amazon Web Services account.',
        ),
      ),
    ]),
  ),
  RetentionLockTimeInDays: v.optional(
    v.intersect([
      RetentionLockTimeInDaysSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tape retention lock time is set in days. Tape retention lock can be enabled for up to 100 years (36,500 days).',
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
          "<p>A list of up to 50 tags that can be assigned to tape pool. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        ),
      ),
    ]),
  ),
})

export type CreateTapePoolInput = v.InferOutput<typeof CreateTapePoolInputSchema>

export const CreateTapeWithBarcodeOutputSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique Amazon Resource Name (ARN) that represents the virtual tape that was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('CreateTapeOutput'),
  v.metadata({
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST12345' }],
  }),
)

export type CreateTapeWithBarcodeOutput = v.InferOutput<typeof CreateTapeWithBarcodeOutputSchema>

export const TapeSizeSchema = v.pipe(v.number(), v.integer())

export type TapeSize = v.InferOutput<typeof TapeSizeSchema>

export const TapeBarcodeSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Z0-9]*$/),
  v.minCodePoints(5),
  v.maxCodePoints(16),
)

export type TapeBarcode = v.InferOutput<typeof TapeBarcodeSchema>

export const CreateTapeWithBarcodeInputSchema = v.pipe(
  v.object({
    GatewayARN: v.intersect([
      GatewayARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique Amazon Resource Name (ARN) that represents the gateway to associate the virtual tape with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
        ),
      ),
    ]),
    TapeSizeInBytes: v.intersect([
      TapeSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The size, in bytes, of the virtual tape that you want to create.</p> <note> <p>The size must be aligned by gigabyte (1024*1024*1024 bytes).</p> </note>',
        ),
      ),
    ]),
    TapeBarcode: v.intersect([
      TapeBarcodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The barcode that you want to assign to the tape.</p> <note> <p>Barcodes cannot be reused. This includes barcodes used for tapes that have been deleted.</p> </note>',
        ),
      ),
    ]),
    KMSEncrypted: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    KMSKey: v.optional(
      v.intersect([
        KMSKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          ),
        ),
      ]),
    ),
    PoolId: v.optional(
      v.intersect([
        PoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Deep Archive) that corresponds to the pool.',
          ),
        ),
      ]),
    ),
    Worm: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>TRUE</code> if the tape you are creating is to be configured as a write-once-read-many (WORM) tape.',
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
            "<p>A list of up to 50 tags that can be assigned to a virtual tape that has a barcode. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('CreateTapeWithBarcodeInput'),
)

export type CreateTapeWithBarcodeInput = v.InferOutput<typeof CreateTapeWithBarcodeInputSchema>

export const TapeARNsSchema = v.pipe(
  v.array(TapeARNSchema),
  v.description(
    "The Amazon Resource Name (ARN) of each of the tapes you want to list. If you don't specify a tape ARN, the response lists all tapes in both your VTL and VTS.",
  ),
)

export type TapeARNs = v.InferOutput<typeof TapeARNsSchema>

export const CreateTapesOutputSchema = v.pipe(
  v.partial(
    v.object({
      TapeARNs: v.intersect([
        TapeARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of unique Amazon Resource Names (ARNs) that represents the virtual tapes that were created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('CreateTapeOutput'),
  v.metadata({
    examples: [
      {
        TapeARNs: [
          'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST38A29D',
          'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST3AA29F',
          'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST3BA29E',
        ],
      },
    ],
  }),
)

export type CreateTapesOutput = v.InferOutput<typeof CreateTapesOutputSchema>

export const NumTapesToCreateSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))

export type NumTapesToCreate = v.InferOutput<typeof NumTapesToCreateSchema>

export const TapeBarcodePrefixSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Z]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(4),
)

export type TapeBarcodePrefix = v.InferOutput<typeof TapeBarcodePrefixSchema>

export const CreateTapesInputSchema = v.pipe(
  v.object({
    GatewayARN: v.intersect([
      GatewayARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique Amazon Resource Name (ARN) that represents the gateway to associate the virtual tapes with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
        ),
      ),
    ]),
    TapeSizeInBytes: v.intersect([
      TapeSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The size, in bytes, of the virtual tapes that you want to create.</p> <note> <p>The size must be aligned by gigabyte (1024*1024*1024 bytes).</p> </note>',
        ),
      ),
    ]),
    ClientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique identifier that you use to retry a request. If you retry a request, use the same <code>ClientToken</code> you specified in the initial request.</p> <note> <p>Using the same <code>ClientToken</code> prevents creating the tape multiple times.</p> </note>',
        ),
      ),
    ]),
    NumTapesToCreate: v.intersect([
      NumTapesToCreateSchema,
      v.pipe(v.any(), v.description('The number of virtual tapes that you want to create.')),
    ]),
    TapeBarcodePrefix: v.intersect([
      TapeBarcodePrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A prefix that you append to the barcode of the virtual tape you are creating. This prefix makes the barcode unique.</p> <note> <p>The prefix must be 1-4 characters in length and must be one of the uppercase letters from A to Z.</p> </note>',
        ),
      ),
    ]),
    KMSEncrypted: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    KMSKey: v.optional(
      v.intersect([
        KMSKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          ),
        ),
      ]),
    ),
    PoolId: v.optional(
      v.intersect([
        PoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
          ),
        ),
      ]),
    ),
    Worm: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>TRUE</code> if the tape you are creating is to be configured as a write-once-read-many (WORM) tape.',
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
            "<p>A list of up to 50 tags that can be assigned to a virtual tape. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('CreateTapesInput'),
)

export type CreateTapesInput = v.InferOutput<typeof CreateTapesInputSchema>

export const DeleteAutomaticTapeCreationPolicyOutputSchema = v.partial(
  v.object({ GatewayARN: GatewayARNSchema }),
)

export type DeleteAutomaticTapeCreationPolicyOutput = v.InferOutput<
  typeof DeleteAutomaticTapeCreationPolicyOutputSchema
>

export const DeleteAutomaticTapeCreationPolicyInputSchema = v.object({
  GatewayARN: GatewayARNSchema,
})

export type DeleteAutomaticTapeCreationPolicyInput = v.InferOutput<
  typeof DeleteAutomaticTapeCreationPolicyInputSchema
>

export const DeleteBandwidthRateLimitOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose bandwidth rate information was deleted.',
  ),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  }),
)

export type DeleteBandwidthRateLimitOutput = v.InferOutput<
  typeof DeleteBandwidthRateLimitOutputSchema
>

export const BandwidthTypeSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(25))

export type BandwidthType = v.InferOutput<typeof BandwidthTypeSchema>

export const DeleteBandwidthRateLimitInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    BandwidthType: v.intersect([
      BandwidthTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One of the BandwidthType values that indicates the gateway bandwidth rate limit to delete.</p> <p>Valid Values: <code>UPLOAD</code> | <code>DOWNLOAD</code> | <code>ALL</code> </p>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DeleteBandwidthRateLimitInput$BandwidthType</a> </p> </li> </ul>',
  ),
)

export type DeleteBandwidthRateLimitInput = v.InferOutput<
  typeof DeleteBandwidthRateLimitInputSchema
>

export const IqnNameSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-z:.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type IqnName = v.InferOutput<typeof IqnNameSchema>

export const DeleteChapCredentialsOutputSchema = v.pipe(
  v.partial(
    v.object({
      TargetARN: v.intersect([
        TargetARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target.')),
      ]),
      InitiatorName: v.intersect([
        IqnNameSchema,
        v.pipe(v.any(), v.description('The iSCSI initiator that connects to the target.')),
      ]),
    }),
  ),
  v.description('A JSON object containing the following fields:'),
  v.metadata({
    examples: [
      {
        InitiatorName: 'iqn.1991-05.com.microsoft:computername.domain.example.com',
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
      },
    ],
  }),
)

export type DeleteChapCredentialsOutput = v.InferOutput<typeof DeleteChapCredentialsOutputSchema>

export const DeleteChapCredentialsInputSchema = v.pipe(
  v.object({
    TargetARN: v.intersect([
      TargetARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
        ),
      ),
    ]),
    InitiatorName: v.intersect([
      IqnNameSchema,
      v.pipe(v.any(), v.description('The iSCSI initiator that connects to the target.')),
    ]),
  }),
  v.description(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>DeleteChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>DeleteChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
  ),
)

export type DeleteChapCredentialsInput = v.InferOutput<typeof DeleteChapCredentialsInputSchema>

export const DeleteFileShareOutputSchema = v.pipe(
  v.partial(
    v.object({
      FileShareARN: v.intersect([
        FileShareARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the deleted file share.')),
      ]),
    }),
  ),
  v.description('DeleteFileShareOutput'),
)

export type DeleteFileShareOutput = v.InferOutput<typeof DeleteFileShareOutputSchema>

export const DeleteFileShareInputSchema = v.pipe(
  v.object({
    FileShareARN: v.intersect([
      FileShareARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the file share to be deleted.'),
      ),
    ]),
    ForceDelete: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If this value is set to <code>true</code>, the operation deletes a file share immediately and aborts all data uploads to Amazon Web Services. Otherwise, the file share is not deleted until all data is uploaded to Amazon Web Services. This process aborts the data upload process, and the file share enters the <code>FORCE_DELETING</code> status.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('DeleteFileShareInput'),
)

export type DeleteFileShareInput = v.InferOutput<typeof DeleteFileShareInputSchema>

export const DeleteGatewayOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.description('A JSON object containing the ID of the deleted gateway.'),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  }),
)

export type DeleteGatewayOutput = v.InferOutput<typeof DeleteGatewayOutputSchema>

export const DeleteGatewayInputSchema = v.pipe(
  v.object({ GatewayARN: GatewayARNSchema }),
  v.description('A JSON object containing the ID of the gateway to delete.'),
)

export type DeleteGatewayInput = v.InferOutput<typeof DeleteGatewayInputSchema>

export const DeleteSnapshotScheduleOutputSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(v.any(), v.description('The volume which snapshot schedule was deleted.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  }),
)

export type DeleteSnapshotScheduleOutput = v.InferOutput<typeof DeleteSnapshotScheduleOutputSchema>

export const DeleteSnapshotScheduleInputSchema = v.object({
  VolumeARN: v.intersect([
    VolumeARNSchema,
    v.pipe(v.any(), v.description('The volume which snapshot schedule to delete.')),
  ]),
})

export type DeleteSnapshotScheduleInput = v.InferOutput<typeof DeleteSnapshotScheduleInputSchema>

export const DeleteTapeOutputSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the deleted virtual tape.'),
        ),
      ]),
    }),
  ),
  v.description('DeleteTapeOutput'),
  v.metadata({
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST05A2A0' }],
  }),
)

export type DeleteTapeOutput = v.InferOutput<typeof DeleteTapeOutputSchema>

export const DeleteTapeInputSchema = v.pipe(
  v.object({
    GatewayARN: v.intersect([
      GatewayARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique Amazon Resource Name (ARN) of the gateway that the virtual tape to delete is associated with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
        ),
      ),
    ]),
    TapeARN: v.intersect([
      TapeARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the virtual tape to delete.'),
      ),
    ]),
    BypassGovernanceRetention: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Set to <code>TRUE</code> to delete an archived tape that belongs to a custom pool with tape retention lock. Only archived tapes with tape retention lock set to <code>governance</code> can be deleted. Archived tapes with tape retention lock set to <code>compliance</code> can't be deleted.",
          ),
        ),
      ]),
    ),
  }),
  v.description('DeleteTapeInput'),
)

export type DeleteTapeInput = v.InferOutput<typeof DeleteTapeInputSchema>

export const DeleteTapeArchiveOutputSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the virtual tape that was deleted from the virtual tape shelf (VTS).',
          ),
        ),
      ]),
    }),
  ),
  v.description('DeleteTapeArchiveOutput'),
  v.metadata({
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST05A2A0' }],
  }),
)

export type DeleteTapeArchiveOutput = v.InferOutput<typeof DeleteTapeArchiveOutputSchema>

export const DeleteTapeArchiveInputSchema = v.pipe(
  v.object({
    TapeARN: v.intersect([
      TapeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the virtual tape to delete from the virtual tape shelf (VTS).',
        ),
      ),
    ]),
    BypassGovernanceRetention: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Set to <code>TRUE</code> to delete an archived tape that belongs to a custom pool with tape retention lock. Only archived tapes with tape retention lock set to <code>governance</code> can be deleted. Archived tapes with tape retention lock set to <code>compliance</code> can't be deleted.",
          ),
        ),
      ]),
    ),
  }),
  v.description('DeleteTapeArchiveInput'),
)

export type DeleteTapeArchiveInput = v.InferOutput<typeof DeleteTapeArchiveInputSchema>

export const DeleteTapePoolOutputSchema = v.partial(
  v.object({
    PoolARN: v.intersect([
      PoolARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the custom tape pool being deleted.'),
      ),
    ]),
  }),
)

export type DeleteTapePoolOutput = v.InferOutput<typeof DeleteTapePoolOutputSchema>

export const DeleteTapePoolInputSchema = v.object({
  PoolARN: v.intersect([
    PoolARNSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the custom tape pool to delete.'),
    ),
  ]),
})

export type DeleteTapePoolInput = v.InferOutput<typeof DeleteTapePoolInputSchema>

export const DeleteVolumeOutputSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the storage volume that was deleted. It is the same ARN you provided in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the storage volume that was deleted.',
  ),
  v.metadata({
    examples: [
      {
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  }),
)

export type DeleteVolumeOutput = v.InferOutput<typeof DeleteVolumeOutputSchema>

export const DeleteVolumeInputSchema = v.pipe(
  v.object({
    VolumeARN: v.intersect([
      VolumeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
        ),
      ),
    ]),
  }),
  v.description('A JSON object containing the <a>DeleteVolumeInput$VolumeARN</a> to delete.'),
)

export type DeleteVolumeInput = v.InferOutput<typeof DeleteVolumeInputSchema>

export const AvailabilityMonitorTestStatusSchema = v.picklist(['COMPLETE', 'FAILED', 'PENDING'])

export type AvailabilityMonitorTestStatus = v.InferOutput<
  typeof AvailabilityMonitorTestStatusSchema
>

export const TimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const DescribeAvailabilityMonitorTestOutputSchema = v.partial(
  v.object({
    GatewayARN: GatewayARNSchema,
    Status: v.intersect([
      AvailabilityMonitorTestStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The status of the high availability monitoring test. If a test hasn't been performed, the value of this field is null.",
        ),
      ),
    ]),
    StartTime: v.intersect([
      TimeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time the high availability monitoring test was started. If a test hasn't been performed, the value of this field is null.",
        ),
      ),
    ]),
  }),
)

export type DescribeAvailabilityMonitorTestOutput = v.InferOutput<
  typeof DescribeAvailabilityMonitorTestOutputSchema
>

export const DescribeAvailabilityMonitorTestInputSchema = v.object({ GatewayARN: GatewayARNSchema })

export type DescribeAvailabilityMonitorTestInput = v.InferOutput<
  typeof DescribeAvailabilityMonitorTestInputSchema
>

export const BandwidthUploadRateLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(51200))

export type BandwidthUploadRateLimit = v.InferOutput<typeof BandwidthUploadRateLimitSchema>

export const BandwidthDownloadRateLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(102400))

export type BandwidthDownloadRateLimit = v.InferOutput<typeof BandwidthDownloadRateLimitSchema>

export const DescribeBandwidthRateLimitOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      AverageUploadRateLimitInBitsPerSec: v.intersect([
        BandwidthUploadRateLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average upload bandwidth rate limit in bits per second. This field does not appear in the response if the upload rate limit is not set.',
          ),
        ),
      ]),
      AverageDownloadRateLimitInBitsPerSec: v.intersect([
        BandwidthDownloadRateLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average download bandwidth rate limit in bits per second. This field does not appear in the response if the download rate limit is not set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A JSON object containing the following fields:'),
  v.metadata({
    examples: [
      {
        AverageDownloadRateLimitInBitsPerSec: 204800,
        AverageUploadRateLimitInBitsPerSec: 102400,
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      },
    ],
  }),
)

export type DescribeBandwidthRateLimitOutput = v.InferOutput<
  typeof DescribeBandwidthRateLimitOutputSchema
>

export const DescribeBandwidthRateLimitInputSchema = v.pipe(
  v.object({ GatewayARN: GatewayARNSchema }),
  v.description('A JSON object containing the Amazon Resource Name (ARN) of the gateway.'),
)

export type DescribeBandwidthRateLimitInput = v.InferOutput<
  typeof DescribeBandwidthRateLimitInputSchema
>

export const HourOfDaySchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23))

export type HourOfDay = v.InferOutput<typeof HourOfDaySchema>

export const MinuteOfHourSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(59))

export type MinuteOfHour = v.InferOutput<typeof MinuteOfHourSchema>

export const DayOfWeekSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(6))

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const DaysOfWeekSchema = v.pipe(v.array(DayOfWeekSchema), v.minLength(1), v.maxLength(7))

export type DaysOfWeek = v.InferOutput<typeof DaysOfWeekSchema>

export const BandwidthRateLimitIntervalSchema = v.pipe(
  v.object({
    StartHourOfDay: v.intersect([
      HourOfDaySchema,
      v.pipe(
        v.any(),
        v.description(' The hour of the day to start the bandwidth rate limit interval. '),
      ),
    ]),
    StartMinuteOfHour: v.intersect([
      MinuteOfHourSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The minute of the hour to start the bandwidth rate limit interval. The interval begins at the start of that minute. To begin an interval exactly at the start of the hour, use the value <code>0</code>. ',
        ),
      ),
    ]),
    EndHourOfDay: v.intersect([
      HourOfDaySchema,
      v.pipe(
        v.any(),
        v.description(' The hour of the day to end the bandwidth rate limit interval. '),
      ),
    ]),
    EndMinuteOfHour: v.intersect([
      MinuteOfHourSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The minute of the hour to end the bandwidth rate limit interval. </p> <important> <p> The bandwidth rate limit interval ends at the end of the minute. To end an interval at the end of an hour, use the value <code>59</code>. </p> </important>',
        ),
      ),
    ]),
    DaysOfWeek: v.intersect([
      DaysOfWeekSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The days of the week component of the bandwidth rate limit interval, represented as ordinal numbers from 0 to 6, where 0 represents Sunday and 6 represents Saturday. ',
        ),
      ),
    ]),
    AverageUploadRateLimitInBitsPerSec: v.optional(
      v.intersect([
        BandwidthUploadRateLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The average upload rate limit component of the bandwidth rate limit interval, in bits per second. This field does not appear in the response if the upload rate limit is not set. ',
          ),
        ),
      ]),
    ),
    AverageDownloadRateLimitInBitsPerSec: v.optional(
      v.intersect([
        BandwidthDownloadRateLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The average download rate limit component of the bandwidth rate limit interval, in bits per second. This field does not appear in the response if the download rate limit is not set. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' Describes a bandwidth rate limit interval for a gateway. A bandwidth rate limit schedule consists of one or more bandwidth rate limit intervals. A bandwidth rate limit interval defines a period of time on one or more days of the week, during which bandwidth rate limits are specified for uploading, downloading, or both. ',
  ),
)

export type BandwidthRateLimitInterval = v.InferOutput<typeof BandwidthRateLimitIntervalSchema>

export const BandwidthRateLimitIntervalsSchema = v.pipe(
  v.array(BandwidthRateLimitIntervalSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type BandwidthRateLimitIntervals = v.InferOutput<typeof BandwidthRateLimitIntervalsSchema>

export const DescribeBandwidthRateLimitScheduleOutputSchema = v.partial(
  v.object({
    GatewayARN: GatewayARNSchema,
    BandwidthRateLimitIntervals: v.intersect([
      BandwidthRateLimitIntervalsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An array that contains the bandwidth rate limit intervals for a tape or volume gateway. ',
        ),
      ),
    ]),
  }),
)

export type DescribeBandwidthRateLimitScheduleOutput = v.InferOutput<
  typeof DescribeBandwidthRateLimitScheduleOutputSchema
>

export const DescribeBandwidthRateLimitScheduleInputSchema = v.object({
  GatewayARN: GatewayARNSchema,
})

export type DescribeBandwidthRateLimitScheduleInput = v.InferOutput<
  typeof DescribeBandwidthRateLimitScheduleInputSchema
>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const DescribeCacheOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      DiskIds: v.intersect([
        DiskIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
          ),
        ),
      ]),
      CacheAllocatedInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The amount of cache in bytes allocated to a gateway.')),
      ]),
      CacheUsedPercentage: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "Percent use of the gateway's cache storage. This metric applies only to the gateway-cached volume setup. The sample is taken at the end of the reporting period.",
          ),
        ),
      ]),
      CacheDirtyPercentage: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "The file share's contribution to the overall percentage of the gateway's cache that has not been persisted to Amazon Web Services. The sample is taken at the end of the reporting period.",
          ),
        ),
      ]),
      CacheHitPercentage: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Percent of application read operations from the file shares that are served from cache. The sample is taken at the end of the reporting period.',
          ),
        ),
      ]),
      CacheMissPercentage: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Percent of application read operations from the file shares that are not served from cache. The sample is taken at the end of the reporting period.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeCacheOutput = v.InferOutput<typeof DescribeCacheOutputSchema>

export const DescribeCacheInputSchema = v.object({ GatewayARN: GatewayARNSchema })

export type DescribeCacheInput = v.InferOutput<typeof DescribeCacheInputSchema>

export const VolumeIdSchema = v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(30))

export type VolumeId = v.InferOutput<typeof VolumeIdSchema>

export const VolumeTypeSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(100))

export type VolumeType = v.InferOutput<typeof VolumeTypeSchema>

export const VolumeStatusSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))

export type VolumeStatus = v.InferOutput<typeof VolumeStatusSchema>

export const VolumeAttachmentStatusSchema = v.pipe(
  v.string(),
  v.minCodePoints(3),
  v.maxCodePoints(50),
)

export type VolumeAttachmentStatus = v.InferOutput<typeof VolumeAttachmentStatusSchema>

export const DoubleObjectSchema = v.number()

export type DoubleObject = v.InferOutput<typeof DoubleObjectSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const PositiveIntObjectSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PositiveIntObject = v.InferOutput<typeof PositiveIntObjectSchema>

export const VolumeiSCSIAttributesSchema = v.pipe(
  v.partial(
    v.object({
      TargetARN: v.intersect([
        TargetARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the volume target.')),
      ]),
      NetworkInterfaceId: v.intersect([
        NetworkInterfaceIdSchema,
        v.pipe(v.any(), v.description('The network interface identifier.')),
      ]),
      NetworkInterfacePort: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The port used to communicate with iSCSI targets.')),
      ]),
      LunNumber: v.intersect([
        PositiveIntObjectSchema,
        v.pipe(v.any(), v.description('The logical disk number.')),
      ]),
      ChapEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether mutual CHAP is enabled for the iSCSI target.'),
        ),
      ]),
    }),
  ),
  v.description('Lists iSCSI information about a volume.'),
)

export type VolumeiSCSIAttributes = v.InferOutput<typeof VolumeiSCSIAttributesSchema>

export const CreatedDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedDate = v.InferOutput<typeof CreatedDateSchema>

export const VolumeUsedInBytesSchema = v.pipe(v.number(), v.integer())

export type VolumeUsedInBytes = v.InferOutput<typeof VolumeUsedInBytesSchema>

export const CachediSCSIVolumeSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the storage volume.')),
      ]),
      VolumeId: v.intersect([
        VolumeIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the volume, e.g., vol-AE4B946D.')),
      ]),
      VolumeType: v.intersect([
        VolumeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'One of the VolumeType enumeration values that describes the type of the volume.',
          ),
        ),
      ]),
      VolumeStatus: v.intersect([
        VolumeStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'One of the VolumeStatus values that indicates the state of the storage volume.',
          ),
        ),
      ]),
      VolumeAttachmentStatus: v.intersect([
        VolumeAttachmentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether a storage volume is attached to or detached from a gateway. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#attach-detach-volume">Moving your volumes to a different gateway</a>.',
          ),
        ),
      ]),
      VolumeSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size, in bytes, of the volume capacity.')),
      ]),
      VolumeProgress: v.intersect([
        DoubleObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the cached volume is not restoring or bootstrapping.',
          ),
        ),
      ]),
      SourceSnapshotId: v.intersect([
        SnapshotIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the cached volume was created from a snapshot, this field contains the snapshot ID used, e.g., snap-78e22663. Otherwise, this field is not included.',
          ),
        ),
      ]),
      VolumeiSCSIAttributes: v.intersect([
        VolumeiSCSIAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        CreatedDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date the volume was created. Volumes created prior to March 28, 2017 don’t have this timestamp.',
          ),
        ),
      ]),
      VolumeUsedInBytes: v.intersect([
        VolumeUsedInBytesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The size of the data stored on the volume in bytes. This value is calculated based on the number of blocks that are touched, instead of the actual amount of data written. This value can be useful for sequential write patterns but less accurate for random write patterns. <code>VolumeUsedInBytes</code> is different from the compressed size of the volume, which is the value that is used to calculate your bill.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> <p>If you use a delete tool that overwrites the data on your volume with random data, your usage will not be reduced. This is because the random data is not compressible. If you want to reduce the amount of billed storage on your volume, we recommend overwriting your files with zeros to compress the data to a negligible amount of actual storage.</p> </note>',
          ),
        ),
      ]),
      KMSKey: KMSKeySchema,
      TargetName: v.intersect([
        TargetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an iSCSI cached volume.'),
)

export type CachediSCSIVolume = v.InferOutput<typeof CachediSCSIVolumeSchema>

export const CachediSCSIVolumesSchema = v.array(CachediSCSIVolumeSchema)

export type CachediSCSIVolumes = v.InferOutput<typeof CachediSCSIVolumesSchema>

export const DescribeCachediSCSIVolumesOutputSchema = v.pipe(
  v.partial(
    v.object({
      CachediSCSIVolumes: v.intersect([
        CachediSCSIVolumesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects where each object contains metadata about one cached volume.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A JSON object containing the following fields:'),
  v.metadata({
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
  }),
)

export type DescribeCachediSCSIVolumesOutput = v.InferOutput<
  typeof DescribeCachediSCSIVolumesOutputSchema
>

export const VolumeARNsSchema = v.array(VolumeARNSchema)

export type VolumeARNs = v.InferOutput<typeof VolumeARNsSchema>

export const DescribeCachediSCSIVolumesInputSchema = v.object({
  VolumeARNs: v.intersect([
    VolumeARNsSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of strings where each string represents the Amazon Resource Name (ARN) of a cached volume. All of the specified cached volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.',
      ),
    ),
  ]),
})

export type DescribeCachediSCSIVolumesInput = v.InferOutput<
  typeof DescribeCachediSCSIVolumesInputSchema
>

export const ChapSecretSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type ChapSecret = v.InferOutput<typeof ChapSecretSchema>

export const ChapInfoSchema = v.pipe(
  v.partial(
    v.object({
      TargetARN: v.intersect([
        TargetARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the volume.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
          ),
        ),
      ]),
      SecretToAuthenticateInitiator: v.intersect([
        ChapSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            'The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.',
          ),
        ),
      ]),
      InitiatorName: v.intersect([
        IqnNameSchema,
        v.pipe(v.any(), v.description('The iSCSI initiator that connects to the target.')),
      ]),
      SecretToAuthenticateTarget: v.intersect([
        ChapSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            'The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g., Windows client).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes Challenge-Handshake Authentication Protocol (CHAP) information that supports authentication between your gateway and iSCSI initiators.',
  ),
)

export type ChapInfo = v.InferOutput<typeof ChapInfoSchema>

export const ChapCredentialsSchema = v.array(ChapInfoSchema)

export type ChapCredentials = v.InferOutput<typeof ChapCredentialsSchema>

export const DescribeChapCredentialsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ChapCredentials: v.intersect([
        ChapCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of <a>ChapInfo</a> objects that represent CHAP credentials. Each object in the array contains CHAP credential information for one target-initiator pair. If no CHAP credentials are set, an empty array is returned. CHAP credential information is provided in a JSON object with the following fields:</p> <ul> <li> <p> <b>InitiatorName</b>: The iSCSI initiator that connects to the target.</p> </li> <li> <p> <b>SecretToAuthenticateInitiator</b>: The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.</p> </li> <li> <p> <b>SecretToAuthenticateTarget</b>: The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g. Windows client).</p> </li> <li> <p> <b>TargetARN</b>: The Amazon Resource Name (ARN) of the storage volume.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A JSON object containing the following fields:'),
  v.metadata({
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
  }),
)

export type DescribeChapCredentialsOutput = v.InferOutput<
  typeof DescribeChapCredentialsOutputSchema
>

export const DescribeChapCredentialsInputSchema = v.pipe(
  v.object({
    TargetARN: v.intersect([
      TargetARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
        ),
      ),
    ]),
  }),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the iSCSI volume target.',
  ),
)

export type DescribeChapCredentialsInput = v.InferOutput<typeof DescribeChapCredentialsInputSchema>

export const FileSystemAssociationStatusSchema = v.pipe(
  v.string(),
  v.minCodePoints(3),
  v.maxCodePoints(50),
)

export type FileSystemAssociationStatus = v.InferOutput<typeof FileSystemAssociationStatusSchema>

export const FileSystemAssociationSyncErrorCodeSchema = v.string()

export type FileSystemAssociationSyncErrorCode = v.InferOutput<
  typeof FileSystemAssociationSyncErrorCodeSchema
>

export const FileSystemAssociationStatusDetailSchema = v.pipe(
  v.partial(
    v.object({
      ErrorCode: v.intersect([
        FileSystemAssociationSyncErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description('The error code for a given file system association status.'),
        ),
      ]),
    }),
  ),
  v.description('Detailed information on file system association status.'),
)

export type FileSystemAssociationStatusDetail = v.InferOutput<
  typeof FileSystemAssociationStatusDetailSchema
>

export const FileSystemAssociationStatusDetailsSchema = v.array(
  FileSystemAssociationStatusDetailSchema,
)

export type FileSystemAssociationStatusDetails = v.InferOutput<
  typeof FileSystemAssociationStatusDetailsSchema
>

export const FileSystemAssociationInfoSchema = v.pipe(
  v.partial(
    v.object({
      FileSystemAssociationARN: v.intersect([
        FileSystemAssociationARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the file system association.'),
        ),
      ]),
      LocationARN: v.intersect([
        FileSystemLocationARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the backend Amazon FSx file system used for storing file data. For information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_FileSystem.html">FileSystem</a> in the <i>Amazon FSx API Reference</i>.',
          ),
        ),
      ]),
      FileSystemAssociationStatus: v.intersect([
        FileSystemAssociationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the file system association. Valid Values: <code>AVAILABLE</code> | <code>CREATING</code> | <code>DELETING</code> | <code>FORCE_DELETING</code> | <code>UPDATING</code> | <code>ERROR</code> ',
          ),
        ),
      ]),
      AuditDestinationARN: v.intersect([
        AuditDestinationARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the storage used for the audit logs.'),
        ),
      ]),
      GatewayARN: GatewayARNSchema,
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of up to 50 tags assigned to the SMB file share, sorted alphabetically by key name. Each tag is a key-value pair.',
          ),
        ),
      ]),
      CacheAttributes: CacheAttributesSchema,
      EndpointNetworkConfiguration: v.intersect([
        EndpointNetworkConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies network configuration information for the gateway associated with the Amazon FSx file system.</p> <note> <p>If multiple file systems are associated with this gateway, this parameter's <code>IpAddresses</code> field is required.</p> </note>",
          ),
        ),
      ]),
      FileSystemAssociationStatusDetails: v.intersect([
        FileSystemAssociationStatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array containing the FileSystemAssociationStatusDetail data type, which provides detailed information on file system association status.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the object returned by <code>DescribeFileSystemAssociations</code> that describes a created file system association.',
  ),
)

export type FileSystemAssociationInfo = v.InferOutput<typeof FileSystemAssociationInfoSchema>

export const FileSystemAssociationInfoListSchema = v.array(FileSystemAssociationInfoSchema)

export type FileSystemAssociationInfoList = v.InferOutput<
  typeof FileSystemAssociationInfoListSchema
>

export const DescribeFileSystemAssociationsOutputSchema = v.partial(
  v.object({
    FileSystemAssociationInfoList: v.intersect([
      FileSystemAssociationInfoListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array containing the <code>FileSystemAssociationInfo</code> data type of each file system association to be described. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFileSystemAssociationsOutput = v.InferOutput<
  typeof DescribeFileSystemAssociationsOutputSchema
>

export const FileSystemAssociationARNListSchema = v.pipe(
  v.array(FileSystemAssociationARNSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type FileSystemAssociationARNList = v.InferOutput<typeof FileSystemAssociationARNListSchema>

export const DescribeFileSystemAssociationsInputSchema = v.object({
  FileSystemAssociationARNList: v.intersect([
    FileSystemAssociationARNListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array containing the Amazon Resource Name (ARN) of each file system association to be described.',
      ),
    ),
  ]),
})

export type DescribeFileSystemAssociationsInput = v.InferOutput<
  typeof DescribeFileSystemAssociationsInputSchema
>

export const GatewayIdSchema = v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(30))

export type GatewayId = v.InferOutput<typeof GatewayIdSchema>

export const GatewayStateSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(25))

export type GatewayState = v.InferOutput<typeof GatewayStateSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      Ipv4Address: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Internet Protocol version 4 (IPv4) address of the interface.'),
        ),
      ]),
      MacAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Media Access Control (MAC) address of the interface.</p> <note> <p>This is currently unsupported and will not be returned in output.</p> </note>',
          ),
        ),
      ]),
      Ipv6Address: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Internet Protocol version 6 (IPv6) address of the interface. <i>Currently not supported</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description("Describes a gateway's network interface."),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const GatewayNetworkInterfacesSchema = v.array(NetworkInterfaceSchema)

export type GatewayNetworkInterfaces = v.InferOutput<typeof GatewayNetworkInterfacesSchema>

export const NextUpdateAvailabilityDateSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(25),
)

export type NextUpdateAvailabilityDate = v.InferOutput<typeof NextUpdateAvailabilityDateSchema>

export const LastSoftwareUpdateSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25))

export type LastSoftwareUpdate = v.InferOutput<typeof LastSoftwareUpdateSchema>

export const Ec2InstanceIdSchema = v.string()

export type Ec2InstanceId = v.InferOutput<typeof Ec2InstanceIdSchema>

export const Ec2InstanceRegionSchema = v.string()

export type Ec2InstanceRegion = v.InferOutput<typeof Ec2InstanceRegionSchema>

export const CloudWatchLogGroupARNSchema = v.pipe(v.string(), v.maxCodePoints(562))

export type CloudWatchLogGroupARN = v.InferOutput<typeof CloudWatchLogGroupARNSchema>

export const HostEnvironmentSchema = v.picklist([
  'VMWARE',
  'HYPER-V',
  'EC2',
  'KVM',
  'OTHER',
  'SNOWBALL',
])

export type HostEnvironment = v.InferOutput<typeof HostEnvironmentSchema>

export const EndpointTypeSchema = v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(8))

export type EndpointType = v.InferOutput<typeof EndpointTypeSchema>

export const SoftwareUpdatesEndDateSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(25),
)

export type SoftwareUpdatesEndDate = v.InferOutput<typeof SoftwareUpdatesEndDateSchema>

export const DeprecationDateSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25))

export type DeprecationDate = v.InferOutput<typeof DeprecationDateSchema>

export const GatewayCapacitySchema = v.picklist(['Small', 'Medium', 'Large'])

export type GatewayCapacity = v.InferOutput<typeof GatewayCapacitySchema>

export const SupportedGatewayCapacitiesSchema = v.array(GatewayCapacitySchema)

export type SupportedGatewayCapacities = v.InferOutput<typeof SupportedGatewayCapacitiesSchema>

export const HostEnvironmentIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type HostEnvironmentId = v.InferOutput<typeof HostEnvironmentIdSchema>

export const DescribeGatewayInformationOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      GatewayId: v.intersect([
        GatewayIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.',
          ),
        ),
      ]),
      GatewayName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name you configured for your gateway.')),
      ]),
      GatewayTimezone: v.intersect([
        GatewayTimezoneSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates the time zone configured for the gateway.'),
        ),
      ]),
      GatewayState: v.intersect([
        GatewayStateSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates the operating state of the gateway.'),
        ),
      ]),
      GatewayNetworkInterfaces: v.intersect([
        GatewayNetworkInterfacesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a>NetworkInterface</a> array that contains descriptions of the gateway network interfaces.',
          ),
        ),
      ]),
      GatewayType: v.intersect([
        GatewayTypeSchema,
        v.pipe(v.any(), v.description('The type of the gateway.')),
      ]),
      NextUpdateAvailabilityDate: v.intersect([
        NextUpdateAvailabilityDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date on which an update to the gateway is available. This date is in the time zone of the gateway. If the gateway is not available for an update this field is not returned in the response.',
          ),
        ),
      ]),
      LastSoftwareUpdate: v.intersect([
        LastSoftwareUpdateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date on which the last software update was applied to the gateway. If the gateway has never been updated, this field does not return a value in the response. This only only exist and returns once it have been chosen and set by the SGW service, based on the OS version of the gateway VM',
          ),
        ),
      ]),
      Ec2InstanceId: v.intersect([
        Ec2InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon EC2 instance that was used to launch the gateway.'),
        ),
      ]),
      Ec2InstanceRegion: v.intersect([
        Ec2InstanceRegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region where the Amazon EC2 instance is located.'),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of up to 50 tags assigned to the gateway, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
          ),
        ),
      ]),
      VPCEndpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration settings for the virtual private cloud (VPC) endpoint for your gateway.',
          ),
        ),
      ]),
      CloudWatchLogGroupARN: v.intersect([
        CloudWatchLogGroupARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that is used to monitor events in the gateway. This field only only exist and returns once it have been chosen and set by the SGW service, based on the OS version of the gateway VM',
          ),
        ),
      ]),
      HostEnvironment: v.intersect([
        HostEnvironmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of hardware or software platform on which the gateway is running.',
          ),
        ),
      ]),
      EndpointType: v.intersect([
        EndpointTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of endpoint for your gateway.</p> <p>Valid Values: <code>STANDARD</code> | <code>FIPS</code> </p>',
          ),
        ),
      ]),
      SoftwareUpdatesEndDate: v.intersect([
        SoftwareUpdatesEndDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Date after which this gateway will not receive software updates for new features.',
          ),
        ),
      ]),
      DeprecationDate: v.intersect([
        DeprecationDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Date after which this gateway will not receive software updates for new features and bug fixes.',
          ),
        ),
      ]),
      GatewayCapacity: v.intersect([
        GatewayCapacitySchema,
        v.pipe(v.any(), v.description("Specifies the size of the gateway's metadata cache.")),
      ]),
      SupportedGatewayCapacities: v.intersect([
        SupportedGatewayCapacitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the metadata cache sizes that the gateway can support based on its current hardware specifications.',
          ),
        ),
      ]),
      HostEnvironmentId: v.intersect([
        HostEnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the specific instance of the host platform running the gateway. This value is only available for certain host environments, and its format depends on the host environment type.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A JSON object containing the following fields:'),
  v.metadata({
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
  }),
)

export type DescribeGatewayInformationOutput = v.InferOutput<
  typeof DescribeGatewayInformationOutputSchema
>

export const DescribeGatewayInformationInputSchema = v.pipe(
  v.object({ GatewayARN: GatewayARNSchema }),
  v.description('A JSON object containing the ID of the gateway.'),
)

export type DescribeGatewayInformationInput = v.InferOutput<
  typeof DescribeGatewayInformationInputSchema
>

export const DayOfMonthSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(28))

export type DayOfMonth = v.InferOutput<typeof DayOfMonthSchema>

export const DescribeMaintenanceStartTimeOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      HourOfDay: v.intersect([
        HourOfDaySchema,
        v.pipe(
          v.any(),
          v.description(
            'The hour component of the maintenance start time represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
          ),
        ),
      ]),
      MinuteOfHour: v.intersect([
        MinuteOfHourSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minute component of the maintenance start time represented as <i>mm</i>, where <i>mm</i> is the minute (0 to 59). The minute of the hour is in the time zone of the gateway.',
          ),
        ),
      ]),
      DayOfWeek: v.intersect([
        DayOfWeekSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ordinal number between 0 and 6 that represents the day of the week, where 0 represents Sunday and 6 represents Saturday. The day of week is in the time zone of the gateway.',
          ),
        ),
      ]),
      DayOfMonth: v.intersect([
        DayOfMonthSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day of the month component of the maintenance start time represented as an ordinal number from 1 to 28, where 1 represents the first day of the month and 28 represents the last day of the month.',
          ),
        ),
      ]),
      Timezone: v.intersect([
        GatewayTimezoneSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the time zone that is set for the gateway. The start time and day of week specified should be in the time zone of the gateway.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DescribeMaintenanceStartTimeOutput$DayOfMonth</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$DayOfWeek</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$HourOfDay</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$MinuteOfHour</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$Timezone</a> </p> </li> </ul>',
  ),
  v.metadata({
    examples: [
      {
        DayOfWeek: 2,
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        HourOfDay: 15,
        MinuteOfHour: 35,
        Timezone: 'GMT+7:00',
      },
    ],
  }),
)

export type DescribeMaintenanceStartTimeOutput = v.InferOutput<
  typeof DescribeMaintenanceStartTimeOutputSchema
>

export const DescribeMaintenanceStartTimeInputSchema = v.pipe(
  v.object({ GatewayARN: GatewayARNSchema }),
  v.description('A JSON object containing the Amazon Resource Name (ARN) of the gateway.'),
)

export type DescribeMaintenanceStartTimeInput = v.InferOutput<
  typeof DescribeMaintenanceStartTimeInputSchema
>

export const FileShareIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(30)),
  v.description('The ID of the file share.'),
)

export type FileShareId = v.InferOutput<typeof FileShareIdSchema>

export const FileShareStatusSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
  v.description(
    '<p>The status of the file share.</p> <p>Valid Values: <code>CREATING</code> | <code>UPDATING</code> | <code>AVAILABLE</code> | <code>DELETING</code> </p>',
  ),
)

export type FileShareStatus = v.InferOutput<typeof FileShareStatusSchema>

export const PathSchema = v.pipe(
  v.string(),
  v.description('The file share path used by the NFS client to identify the mount point.'),
)

export type Path = v.InferOutput<typeof PathSchema>

export const NFSFileShareInfoSchema = v.pipe(
  v.partial(
    v.object({
      NFSFileShareDefaults: NFSFileShareDefaultsSchema,
      FileShareARN: FileShareARNSchema,
      FileShareId: FileShareIdSchema,
      FileShareStatus: FileShareStatusSchema,
      GatewayARN: GatewayARNSchema,
      KMSEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      KMSKey: KMSKeySchema,
      Path: PathSchema,
      Role: RoleSchema,
      LocationARN: LocationARNSchema,
      DefaultStorageClass: v.intersect([
        StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          ),
        ),
      ]),
      ObjectACL: ObjectACLSchema,
      ClientList: FileShareClientListSchema,
      Squash: SquashSchema,
      ReadOnly: v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      GuessMIMETypeEnabled: v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      RequesterPays: v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of up to 50 tags assigned to the NFS file share, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
          ),
        ),
      ]),
      FileShareName: v.intersect([
        FileShareNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          ),
        ),
      ]),
      CacheAttributes: v.intersect([
        CacheAttributesSchema,
        v.pipe(v.any(), v.description('Refresh cache information for the file share.')),
      ]),
      NotificationPolicy: v.intersect([
        NotificationPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          ),
        ),
      ]),
      VPCEndpointDNSName: v.intersect([
        DNSHostNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the DNS name for the VPC endpoint that the NFS file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          ),
        ),
      ]),
      BucketRegion: v.intersect([
        RegionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Region of the S3 bucket where the NFS file share stores files.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          ),
        ),
      ]),
      AuditDestinationARN: v.intersect([
        AuditDestinationARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The Unix file permissions and ownership information assigned, by default, to native S3 objects when an S3 File Gateway discovers them in S3 buckets. This operation is only supported in S3 File Gateways.',
  ),
)

export type NFSFileShareInfo = v.InferOutput<typeof NFSFileShareInfoSchema>

export const NFSFileShareInfoListSchema = v.array(NFSFileShareInfoSchema)

export type NFSFileShareInfoList = v.InferOutput<typeof NFSFileShareInfoListSchema>

export const DescribeNFSFileSharesOutputSchema = v.pipe(
  v.partial(
    v.object({
      NFSFileShareInfoList: v.intersect([
        NFSFileShareInfoListSchema,
        v.pipe(
          v.any(),
          v.description('An array containing a description for each requested file share.'),
        ),
      ]),
    }),
  ),
  v.description('DescribeNFSFileSharesOutput'),
)

export type DescribeNFSFileSharesOutput = v.InferOutput<typeof DescribeNFSFileSharesOutputSchema>

export const FileShareARNListSchema = v.pipe(
  v.array(FileShareARNSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type FileShareARNList = v.InferOutput<typeof FileShareARNListSchema>

export const DescribeNFSFileSharesInputSchema = v.pipe(
  v.object({
    FileShareARNList: v.intersect([
      FileShareARNListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array containing the Amazon Resource Name (ARN) of each file share to be described.',
        ),
      ),
    ]),
  }),
  v.description('DescribeNFSFileSharesInput'),
)

export type DescribeNFSFileSharesInput = v.InferOutput<typeof DescribeNFSFileSharesInputSchema>

export const SMBFileShareInfoSchema = v.pipe(
  v.partial(
    v.object({
      FileShareARN: FileShareARNSchema,
      FileShareId: FileShareIdSchema,
      FileShareStatus: FileShareStatusSchema,
      GatewayARN: GatewayARNSchema,
      KMSEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      KMSKey: KMSKeySchema,
      Path: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description('The file share path used by the SMB client to identify the mount point.'),
        ),
      ]),
      Role: RoleSchema,
      LocationARN: LocationARNSchema,
      DefaultStorageClass: v.intersect([
        StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          ),
        ),
      ]),
      ObjectACL: ObjectACLSchema,
      ReadOnly: v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      GuessMIMETypeEnabled: v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      RequesterPays: v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      SMBACLEnabled: v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If this value is set to <code>true</code>, it indicates that access control list (ACL) is enabled on the SMB file share. If it is set to <code>false</code>, it indicates that file and directory permissions are mapped to the POSIX permission.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p>',
          ),
        ),
      ]),
      AccessBasedEnumeration: v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description('Indicates whether <code>AccessBasedEnumeration</code> is enabled.'),
        ),
      ]),
      AdminUserList: v.intersect([
        UserListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of users or groups in the Active Directory that have administrator rights to the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          ),
        ),
      ]),
      ValidUserList: v.intersect([
        UserListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of users or groups in the Active Directory that are allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          ),
        ),
      ]),
      InvalidUserList: v.intersect([
        UserListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          ),
        ),
      ]),
      AuditDestinationARN: v.intersect([
        AuditDestinationARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
        ),
      ]),
      Authentication: AuthenticationSchema,
      CaseSensitivity: v.intersect([
        CaseSensitivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of up to 50 tags assigned to the SMB file share, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
          ),
        ),
      ]),
      FileShareName: v.intersect([
        FileShareNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          ),
        ),
      ]),
      CacheAttributes: v.intersect([
        CacheAttributesSchema,
        v.pipe(v.any(), v.description('Refresh cache information for the file share.')),
      ]),
      NotificationPolicy: v.intersect([
        NotificationPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          ),
        ),
      ]),
      VPCEndpointDNSName: v.intersect([
        DNSHostNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the DNS name for the VPC endpoint that the SMB file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          ),
        ),
      ]),
      BucketRegion: v.intersect([
        RegionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Region of the S3 bucket where the SMB file share stores files.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          ),
        ),
      ]),
      OplocksEnabled: v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The Windows file permissions and ownership information assigned, by default, to native S3 objects when S3 File Gateway discovers them in S3 buckets. This operation is only supported for S3 File Gateways.',
  ),
)

export type SMBFileShareInfo = v.InferOutput<typeof SMBFileShareInfoSchema>

export const SMBFileShareInfoListSchema = v.array(SMBFileShareInfoSchema)

export type SMBFileShareInfoList = v.InferOutput<typeof SMBFileShareInfoListSchema>

export const DescribeSMBFileSharesOutputSchema = v.pipe(
  v.partial(
    v.object({
      SMBFileShareInfoList: v.intersect([
        SMBFileShareInfoListSchema,
        v.pipe(
          v.any(),
          v.description('An array containing a description for each requested file share.'),
        ),
      ]),
    }),
  ),
  v.description('DescribeSMBFileSharesOutput'),
)

export type DescribeSMBFileSharesOutput = v.InferOutput<typeof DescribeSMBFileSharesOutputSchema>

export const DescribeSMBFileSharesInputSchema = v.pipe(
  v.object({
    FileShareARNList: v.intersect([
      FileShareARNListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array containing the Amazon Resource Name (ARN) of each file share to be described.',
        ),
      ),
    ]),
  }),
  v.description('DescribeSMBFileSharesInput'),
)

export type DescribeSMBFileSharesInput = v.InferOutput<typeof DescribeSMBFileSharesInputSchema>

export const DomainNameSchema = v.pipe(
  v.string(),
  v.regex(/^([a-zA-Z0-9]+[\\.-])+([a-zA-Z0-9])+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const ActiveDirectoryStatusSchema = v.picklist([
  'ACCESS_DENIED',
  'DETACHED',
  'JOINED',
  'JOINING',
  'NETWORK_ERROR',
  'TIMEOUT',
  'UNKNOWN_ERROR',
])

export type ActiveDirectoryStatus = v.InferOutput<typeof ActiveDirectoryStatusSchema>

export const SMBSecurityStrategySchema = v.picklist([
  'ClientSpecified',
  'MandatorySigning',
  'MandatoryEncryption',
])

export type SMBSecurityStrategy = v.InferOutput<typeof SMBSecurityStrategySchema>

export const SMBLocalGroupsSchema = v.pipe(
  v.partial(
    v.object({
      GatewayAdmins: v.intersect([
        UserListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of Active Directory users and groups that have local Gateway Admin permissions. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>DOMAIN\\group1</code>, and <code>group1</code>.</p> <p>Gateway Admins can use the Shared Folders Microsoft Management Console snap-in to force-close files that are open and locked.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
  ),
)

export type SMBLocalGroups = v.InferOutput<typeof SMBLocalGroupsSchema>

export const DescribeSMBSettingsOutputSchema = v.partial(
  v.object({
    GatewayARN: GatewayARNSchema,
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain that the gateway is joined to.')),
    ]),
    ActiveDirectoryStatus: v.intersect([
      ActiveDirectoryStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Indicates the status of a gateway that is a member of the Active Directory domain.</p> <ul> <li> <p> <code>ACCESS_DENIED</code>: Indicates that the <code>JoinDomain</code> operation failed due to an authentication error.</p> </li> <li> <p> <code>DETACHED</code>: Indicates that gateway is not joined to a domain.</p> </li> <li> <p> <code>JOINED</code>: Indicates that the gateway has successfully joined a domain.</p> </li> <li> <p> <code>JOINING</code>: Indicates that a <code>JoinDomain</code> operation is in progress.</p> </li> <li> <p> <code>NETWORK_ERROR</code>: Indicates that <code>JoinDomain</code> operation failed due to a network or connectivity error.</p> </li> <li> <p> <code>TIMEOUT</code>: Indicates that the <code>JoinDomain</code> operation failed because the operation didn't complete within the allotted time.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code>: Indicates that the <code>JoinDomain</code> operation failed due to another type of error.</p> </li> </ul>",
        ),
      ),
    ]),
    SMBGuestPasswordSet: v.intersect([
      Boolean2Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This value is <code>true</code> if a password for the guest user <code>smbguest</code> is set, otherwise <code>false</code>. Only supported for S3 File Gateways.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        ),
      ),
    ]),
    SMBSecurityStrategy: v.intersect([
      SMBSecurityStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of security strategy that was specified for file gateway.</p> <ul> <li> <p> <code>ClientSpecified</code>: If you use this option, requests are established based on what is negotiated by the client. This option is recommended when you want to maximize compatibility across different clients in your environment. Only supported for S3 File Gateways.</p> </li> <li> <p> <code>MandatorySigning</code>: If you use this option, file gateway only allows connections from SMBv2 or SMBv3 clients that have signing enabled. This option works with SMB clients on Microsoft Windows Vista, Windows Server 2008 or newer.</p> </li> <li> <p> <code>MandatoryEncryption</code>: If you use this option, file gateway only allows connections from SMBv3 clients that have encryption enabled. This option is highly recommended for environments that handle sensitive data. This option works with SMB clients on Microsoft Windows 8, Windows Server 2012 or newer.</p> </li> </ul>',
        ),
      ),
    ]),
    FileSharesVisible: v.intersect([
      Boolean2Schema,
      v.pipe(
        v.any(),
        v.description(
          'The shares on this gateway appear when listing shares. Only supported for S3 File Gateways. ',
        ),
      ),
    ]),
    SMBLocalGroups: v.intersect([
      SMBLocalGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
        ),
      ),
    ]),
  }),
)

export type DescribeSMBSettingsOutput = v.InferOutput<typeof DescribeSMBSettingsOutputSchema>

export const DescribeSMBSettingsInputSchema = v.object({ GatewayARN: GatewayARNSchema })

export type DescribeSMBSettingsInput = v.InferOutput<typeof DescribeSMBSettingsInputSchema>

export const RecurrenceInHoursSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(24),
)

export type RecurrenceInHours = v.InferOutput<typeof RecurrenceInHoursSchema>

export const DescriptionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const DescribeSnapshotScheduleOutputSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the volume that was specified in the request.',
          ),
        ),
      ]),
      StartAt: v.intersect([
        HourOfDaySchema,
        v.pipe(
          v.any(),
          v.description(
            'The hour of the day at which the snapshot schedule begins represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
          ),
        ),
      ]),
      RecurrenceInHours: v.intersect([
        RecurrenceInHoursSchema,
        v.pipe(v.any(), v.description('The number of hours between snapshots.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The snapshot description.')),
      ]),
      Timezone: v.intersect([
        GatewayTimezoneSchema,
        v.pipe(v.any(), v.description('A value that indicates the time zone of the gateway.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of up to 50 tags assigned to the snapshot schedule, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeSnapshotScheduleOutput = v.InferOutput<
  typeof DescribeSnapshotScheduleOutputSchema
>

export const DescribeSnapshotScheduleInputSchema = v.pipe(
  v.object({
    VolumeARN: v.intersect([
      VolumeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
        ),
      ),
    ]),
  }),
  v.description(
    'A JSON object containing the <a>DescribeSnapshotScheduleInput$VolumeARN</a> of the volume.',
  ),
)

export type DescribeSnapshotScheduleInput = v.InferOutput<
  typeof DescribeSnapshotScheduleInputSchema
>

export const StorediSCSIVolumeSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the storage volume.')),
      ]),
      VolumeId: v.intersect([
        VolumeIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the volume, e.g., vol-AE4B946D.')),
      ]),
      VolumeType: v.intersect([
        VolumeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'One of the VolumeType enumeration values describing the type of the volume.',
          ),
        ),
      ]),
      VolumeStatus: v.intersect([
        VolumeStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'One of the VolumeStatus values that indicates the state of the storage volume.',
          ),
        ),
      ]),
      VolumeAttachmentStatus: v.intersect([
        VolumeAttachmentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether a storage volume is attached to, detached from, or is in the process of detaching from a gateway. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#attach-detach-volume">Moving your volumes to a different gateway</a>.',
          ),
        ),
      ]),
      VolumeSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size of the volume in bytes.')),
      ]),
      VolumeProgress: v.intersect([
        DoubleObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the stored volume is not restoring or bootstrapping.',
          ),
        ),
      ]),
      VolumeDiskId: v.intersect([
        DiskIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the local disk that was specified in the <a>CreateStorediSCSIVolume</a> operation.',
          ),
        ),
      ]),
      SourceSnapshotId: v.intersect([
        SnapshotIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the stored volume was created from a snapshot, this field contains the snapshot ID used, e.g. snap-78e22663. Otherwise, this field is not included.',
          ),
        ),
      ]),
      PreservedExistingData: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates if when the stored volume was created, existing data on the underlying local disk was preserved.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      VolumeiSCSIAttributes: v.intersect([
        VolumeiSCSIAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        CreatedDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date the volume was created. Volumes created prior to March 28, 2017 don’t have this timestamp.',
          ),
        ),
      ]),
      VolumeUsedInBytes: v.intersect([
        VolumeUsedInBytesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The size of the data stored on the volume in bytes. This value is calculated based on the number of blocks that are touched, instead of the actual amount of data written. This value can be useful for sequential write patterns but less accurate for random write patterns. <code>VolumeUsedInBytes</code> is different from the compressed size of the volume, which is the value that is used to calculate your bill.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> </note>',
          ),
        ),
      ]),
      KMSKey: KMSKeySchema,
      TargetName: v.intersect([
        TargetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an iSCSI stored volume.'),
)

export type StorediSCSIVolume = v.InferOutput<typeof StorediSCSIVolumeSchema>

export const StorediSCSIVolumesSchema = v.array(StorediSCSIVolumeSchema)

export type StorediSCSIVolumes = v.InferOutput<typeof StorediSCSIVolumesSchema>

export const DescribeStorediSCSIVolumesOutputSchema = v.pipe(
  v.partial(
    v.object({
      StorediSCSIVolumes: v.intersect([
        StorediSCSIVolumesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes a single unit of output from <a>DescribeStorediSCSIVolumes</a>. The following fields are returned:</p> <ul> <li> <p> <code>ChapEnabled</code>: Indicates whether mutual CHAP is enabled for the iSCSI target.</p> </li> <li> <p> <code>LunNumber</code>: The logical disk number.</p> </li> <li> <p> <code>NetworkInterfaceId</code>: The network interface ID of the stored volume that initiator use to map the stored volume as an iSCSI target.</p> </li> <li> <p> <code>NetworkInterfacePort</code>: The port used to communicate with iSCSI targets.</p> </li> <li> <p> <code>PreservedExistingData</code>: Indicates when the stored volume was created, existing data on the underlying local disk was preserved.</p> </li> <li> <p> <code>SourceSnapshotId</code>: If the stored volume was created from a snapshot, this field contains the snapshot ID used, e.g. <code>snap-1122aabb</code>. Otherwise, this field is not included.</p> </li> <li> <p> <code>StorediSCSIVolumes</code>: An array of StorediSCSIVolume objects where each object contains metadata about one stored volume.</p> </li> <li> <p> <code>TargetARN</code>: The Amazon Resource Name (ARN) of the volume target.</p> </li> <li> <p> <code>VolumeARN</code>: The Amazon Resource Name (ARN) of the stored volume.</p> </li> <li> <p> <code>VolumeDiskId</code>: The disk ID of the local disk that was specified in the <a>CreateStorediSCSIVolume</a> operation.</p> </li> <li> <p> <code>VolumeId</code>: The unique identifier of the storage volume, e.g. <code>vol-1122AABB</code>.</p> </li> <li> <p> <code>VolumeiSCSIAttributes</code>: An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.</p> </li> <li> <p> <code>VolumeProgress</code>: Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the stored volume is not restoring or bootstrapping.</p> </li> <li> <p> <code>VolumeSizeInBytes</code>: The size of the volume in bytes.</p> </li> <li> <p> <code>VolumeStatus</code>: One of the <code>VolumeStatus</code> values that indicates the state of the volume.</p> </li> <li> <p> <code>VolumeType</code>: One of the enumeration values describing the type of the volume. Currently, only <code>STORED</code> volumes are supported.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeStorediSCSIVolumesOutput = v.InferOutput<
  typeof DescribeStorediSCSIVolumesOutputSchema
>

export const DescribeStorediSCSIVolumesInputSchema = v.pipe(
  v.object({
    VolumeARNs: v.intersect([
      VolumeARNsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of strings where each string represents the Amazon Resource Name (ARN) of a stored volume. All of the specified stored volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.',
        ),
      ),
    ]),
  }),
  v.description(
    'A JSON object containing a list of <a>DescribeStorediSCSIVolumesInput$VolumeARNs</a>.',
  ),
)

export type DescribeStorediSCSIVolumesInput = v.InferOutput<
  typeof DescribeStorediSCSIVolumesInputSchema
>

export const TapeArchiveStatusSchema = v.string()

export type TapeArchiveStatus = v.InferOutput<typeof TapeArchiveStatusSchema>

export const TapeUsageSchema = v.pipe(v.number(), v.integer())

export type TapeUsage = v.InferOutput<typeof TapeUsageSchema>

export const TapeArchiveSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of an archived virtual tape.'),
        ),
      ]),
      TapeBarcode: v.intersect([
        TapeBarcodeSchema,
        v.pipe(v.any(), v.description('The barcode that identifies the archived virtual tape.')),
      ]),
      TapeCreatedDate: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The date the virtual tape was created.')),
      ]),
      TapeSizeInBytes: v.intersect([
        TapeSizeSchema,
        v.pipe(v.any(), v.description('The size, in bytes, of the archived virtual tape.')),
      ]),
      CompletionTime: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The time that the archiving of the virtual tape was completed.</p> <p>The default timestamp format is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
          ),
        ),
      ]),
      RetrievedTo: v.intersect([
        GatewayARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the tape gateway that the virtual tape is being retrieved to.</p> <p>The virtual tape is retrieved from the virtual tape shelf (VTS).</p>',
          ),
        ),
      ]),
      TapeStatus: v.intersect([
        TapeArchiveStatusSchema,
        v.pipe(v.any(), v.description('The current state of the archived virtual tape.')),
      ]),
      TapeUsedInBytes: v.intersect([
        TapeUsageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The size, in bytes, of data stored on the virtual tape.</p> <note> <p>This value is not available for tapes created prior to May 13, 2015.</p> </note>',
          ),
        ),
      ]),
      KMSKey: KMSKeySchema,
      PoolId: v.intersect([
        PoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the pool that was used to archive the tape. The tapes in this pool are archived in the S3 storage class that is associated with the pool.',
          ),
        ),
      ]),
      Worm: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> if the archived tape is stored as write-once-read-many (WORM).',
          ),
        ),
      ]),
      RetentionStartDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the archived tape is subject to tape retention lock, the date that the archived tape started being retained.',
          ),
        ),
      ]),
      PoolEntryDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The time that the tape entered the custom tape pool.</p> <p>The default timestamp format is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a virtual tape that is archived in the virtual tape shelf (VTS).'),
)

export type TapeArchive = v.InferOutput<typeof TapeArchiveSchema>

export const TapeArchivesSchema = v.array(TapeArchiveSchema)

export type TapeArchives = v.InferOutput<typeof TapeArchivesSchema>

export const MarkerSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type Marker = v.InferOutput<typeof MarkerSchema>

export const DescribeTapeArchivesOutputSchema = v.pipe(
  v.partial(
    v.object({
      TapeArchives: v.intersect([
        TapeArchivesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of virtual tape objects in the virtual tape shelf (VTS). The description includes of the Amazon Resource Name (ARN) of the virtual tapes. The information returned includes the Amazon Resource Names (ARNs) of the tapes, size of the tapes, status of the tapes, progress of the description, and tape barcode.',
          ),
        ),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which the virtual tapes that were fetched for description ended. Use this marker in your next request to fetch the next set of virtual tapes in the virtual tape shelf (VTS). If there are no more virtual tapes to describe, this field does not appear in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.description('DescribeTapeArchivesOutput'),
  v.metadata({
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
  }),
)

export type DescribeTapeArchivesOutput = v.InferOutput<typeof DescribeTapeArchivesOutputSchema>

export const DescribeTapeArchivesInputSchema = v.pipe(
  v.partial(
    v.object({
      TapeARNs: v.intersect([
        TapeARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe.',
          ),
        ),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin describing virtual tapes.',
          ),
        ),
      ]),
      Limit: v.intersect([
        PositiveIntObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies that the number of virtual tapes described be limited to the specified number.',
          ),
        ),
      ]),
    }),
  ),
  v.description('DescribeTapeArchivesInput'),
)

export type DescribeTapeArchivesInput = v.InferOutput<typeof DescribeTapeArchivesInputSchema>

export const TapeRecoveryPointStatusSchema = v.string()

export type TapeRecoveryPointStatus = v.InferOutput<typeof TapeRecoveryPointStatusSchema>

export const TapeRecoveryPointInfoSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the virtual tape.')),
      ]),
      TapeRecoveryPointTime: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The time when the point-in-time view of the virtual tape was replicated for later recovery.</p> <p>The default timestamp format of the tape recovery point time is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
          ),
        ),
      ]),
      TapeSizeInBytes: v.intersect([
        TapeSizeSchema,
        v.pipe(v.any(), v.description('The size, in bytes, of the virtual tapes to recover.')),
      ]),
      TapeStatus: v.intersect([
        TapeRecoveryPointStatusSchema,
        v.pipe(v.any(), v.description('The status of the virtual tapes.')),
      ]),
    }),
  ),
  v.description('Describes a recovery point.'),
)

export type TapeRecoveryPointInfo = v.InferOutput<typeof TapeRecoveryPointInfoSchema>

export const TapeRecoveryPointInfosSchema = v.array(TapeRecoveryPointInfoSchema)

export type TapeRecoveryPointInfos = v.InferOutput<typeof TapeRecoveryPointInfosSchema>

export const DescribeTapeRecoveryPointsOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      TapeRecoveryPointInfos: v.intersect([
        TapeRecoveryPointInfosSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of TapeRecoveryPointInfos that are available for the specified gateway.',
          ),
        ),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An opaque string that indicates the position at which the virtual tape recovery points that were listed for description ended.</p> <p>Use this marker in your next request to list the next set of virtual tape recovery points in the list. If there are no more recovery points to describe, this field does not appear in the response.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('DescribeTapeRecoveryPointsOutput'),
  v.metadata({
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
  }),
)

export type DescribeTapeRecoveryPointsOutput = v.InferOutput<
  typeof DescribeTapeRecoveryPointsOutputSchema
>

export const DescribeTapeRecoveryPointsInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    Marker: v.optional(
      v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin describing the virtual tape recovery points.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PositiveIntObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies that the number of virtual tape recovery points that are described be limited to the specified number.',
          ),
        ),
      ]),
    ),
  }),
  v.description('DescribeTapeRecoveryPointsInput'),
)

export type DescribeTapeRecoveryPointsInput = v.InferOutput<
  typeof DescribeTapeRecoveryPointsInputSchema
>

export const TapeStatusSchema = v.string()

export type TapeStatus = v.InferOutput<typeof TapeStatusSchema>

export const VTLDeviceARNSchema = v.pipe(v.string(), v.minCodePoints(50), v.maxCodePoints(500))

export type VTLDeviceARN = v.InferOutput<typeof VTLDeviceARNSchema>

export const TapeSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the virtual tape.')),
      ]),
      TapeBarcode: v.intersect([
        TapeBarcodeSchema,
        v.pipe(v.any(), v.description('The barcode that identifies a specific virtual tape.')),
      ]),
      TapeCreatedDate: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The date the virtual tape was created.')),
      ]),
      TapeSizeInBytes: v.intersect([
        TapeSizeSchema,
        v.pipe(v.any(), v.description('The size, in bytes, of the virtual tape capacity.')),
      ]),
      TapeStatus: v.intersect([
        TapeStatusSchema,
        v.pipe(v.any(), v.description('The current state of the virtual tape.')),
      ]),
      VTLDevice: v.intersect([
        VTLDeviceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The virtual tape library (VTL) device that the virtual tape is associated with.',
          ),
        ),
      ]),
      Progress: v.intersect([
        DoubleObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For archiving virtual tapes, indicates how much data remains to be uploaded before archiving is complete.</p> <p>Range: 0 (not started) to 100 (complete).</p>',
          ),
        ),
      ]),
      TapeUsedInBytes: v.intersect([
        TapeUsageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The size, in bytes, of data stored on the virtual tape.</p> <note> <p>This value is not available for tapes created prior to May 13, 2015.</p> </note>',
          ),
        ),
      ]),
      KMSKey: KMSKeySchema,
      PoolId: v.intersect([
        PoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the pool that contains tapes that will be archived. The tapes in this pool are archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
          ),
        ),
      ]),
      Worm: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the tape is archived as write-once-read-many (WORM), this value is <code>true</code>.',
          ),
        ),
      ]),
      RetentionStartDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the tape is first archived with tape retention lock enabled.',
          ),
        ),
      ]),
      PoolEntryDate: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The date that the tape enters a custom tape pool.')),
      ]),
    }),
  ),
  v.description('Describes a virtual tape object.'),
)

export type Tape = v.InferOutput<typeof TapeSchema>

export const TapesSchema = v.array(TapeSchema)

export type Tapes = v.InferOutput<typeof TapesSchema>

export const DescribeTapesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Tapes: v.intersect([
        TapesSchema,
        v.pipe(v.any(), v.description('An array of virtual tape descriptions.')),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An opaque string that can be used as part of a subsequent <code>DescribeTapes</code> call to retrieve the next page of results.</p> <p>If a response does not contain a marker, then there are no more results to be retrieved.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('DescribeTapesOutput'),
  v.metadata({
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
  }),
)

export type DescribeTapesOutput = v.InferOutput<typeof DescribeTapesOutputSchema>

export const DescribeTapesInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    TapeARNs: v.optional(
      v.intersect([
        TapeARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe. If this parameter is not specified, Tape gateway returns a description of all virtual tapes associated with the specified gateway.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A marker value, obtained in a previous call to <code>DescribeTapes</code>. This marker indicates which page of results to retrieve.</p> <p>If not specified, the first page of results is retrieved.</p>',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PositiveIntObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies that the number of virtual tapes described be limited to the specified number.</p> <note> <p>Amazon Web Services may impose its own limit, if this field is not set.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description('DescribeTapesInput'),
)

export type DescribeTapesInput = v.InferOutput<typeof DescribeTapesInputSchema>

export const DescribeUploadBufferOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      DiskIds: v.intersect([
        DiskIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of the gateway's local disk IDs that are configured as working storage. Each local disk ID is specified as a string (minimum length of 1 and maximum length of 300). If no local disks are configured as working storage, then the DiskIds array is empty.",
          ),
        ),
      ]),
      UploadBufferUsedInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description("The total number of bytes being used in the gateway's upload buffer."),
        ),
      ]),
      UploadBufferAllocatedInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description("The total number of bytes allocated in the gateway's as upload buffer."),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        DiskIds: ['pci-0000:03:00.0-scsi-0:0:0:0', 'pci-0000:04:00.0-scsi-0:1:0:0'],
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        UploadBufferAllocatedInBytes: 161061273600,
        UploadBufferUsedInBytes: 0,
      },
    ],
  }),
)

export type DescribeUploadBufferOutput = v.InferOutput<typeof DescribeUploadBufferOutputSchema>

export const DescribeUploadBufferInputSchema = v.object({ GatewayARN: GatewayARNSchema })

export type DescribeUploadBufferInput = v.InferOutput<typeof DescribeUploadBufferInputSchema>

export const VTLDeviceTypeSchema = v.string()

export type VTLDeviceType = v.InferOutput<typeof VTLDeviceTypeSchema>

export const VTLDeviceVendorSchema = v.string()

export type VTLDeviceVendor = v.InferOutput<typeof VTLDeviceVendorSchema>

export const VTLDeviceProductIdentifierSchema = v.string()

export type VTLDeviceProductIdentifier = v.InferOutput<typeof VTLDeviceProductIdentifierSchema>

export const DeviceiSCSIAttributesSchema = v.pipe(
  v.partial(
    v.object({
      TargetARN: v.intersect([
        TargetARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the unique Amazon Resource Name (ARN) that encodes the iSCSI qualified name(iqn) of a tape drive or media changer target.',
          ),
        ),
      ]),
      NetworkInterfaceId: v.intersect([
        NetworkInterfaceIdSchema,
        v.pipe(v.any(), v.description('The network interface identifier of the VTL device.')),
      ]),
      NetworkInterfacePort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The port used to communicate with iSCSI VTL device targets.'),
        ),
      ]),
      ChapEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether mutual CHAP is enabled for the iSCSI target.'),
        ),
      ]),
    }),
  ),
  v.description('Lists iSCSI information about a VTL device.'),
)

export type DeviceiSCSIAttributes = v.InferOutput<typeof DeviceiSCSIAttributesSchema>

export const VTLDeviceSchema = v.pipe(
  v.partial(
    v.object({
      VTLDeviceARN: v.intersect([
        VTLDeviceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the unique Amazon Resource Name (ARN) of the device (tape drive or media changer).',
          ),
        ),
      ]),
      VTLDeviceType: v.intersect([
        VTLDeviceTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the type of device that the VTL device emulates.'),
        ),
      ]),
      VTLDeviceVendor: v.intersect([
        VTLDeviceVendorSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the vendor of the device that the VTL device object emulates.'),
        ),
      ]),
      VTLDeviceProductIdentifier: v.intersect([
        VTLDeviceProductIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the model number of device that the VTL device emulates.'),
        ),
      ]),
      DeviceiSCSIAttributes: v.intersect([
        DeviceiSCSIAttributesSchema,
        v.pipe(v.any(), v.description('A list of iSCSI information about a VTL device.')),
      ]),
    }),
  ),
  v.description('Represents a device object associated with a tape gateway.'),
)

export type VTLDevice = v.InferOutput<typeof VTLDeviceSchema>

export const VTLDevicesSchema = v.array(VTLDeviceSchema)

export type VTLDevices = v.InferOutput<typeof VTLDevicesSchema>

export const DescribeVTLDevicesOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      VTLDevices: v.intersect([
        VTLDevicesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of VTL device objects composed of the Amazon Resource Name (ARN) of the VTL devices.',
          ),
        ),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which the VTL devices that were fetched for description ended. Use the marker in your next request to fetch the next set of VTL devices in the list. If there are no more VTL devices to describe, this field does not appear in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.description('DescribeVTLDevicesOutput'),
  v.metadata({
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
  }),
)

export type DescribeVTLDevicesOutput = v.InferOutput<typeof DescribeVTLDevicesOutputSchema>

export const VTLDeviceARNsSchema = v.array(VTLDeviceARNSchema)

export type VTLDeviceARNs = v.InferOutput<typeof VTLDeviceARNsSchema>

export const DescribeVTLDevicesInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    VTLDeviceARNs: v.optional(
      v.intersect([
        VTLDeviceARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of strings, where each string represents the Amazon Resource Name (ARN) of a VTL device.</p> <note> <p>All of the specified VTL devices must be from the same gateway. If no VTL devices are specified, the result will contain all devices on the specified gateway.</p> </note>',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin describing the VTL devices.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PositiveIntObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies that the number of VTL devices described be limited to the specified number.',
          ),
        ),
      ]),
    ),
  }),
  v.description('DescribeVTLDevicesInput'),
)

export type DescribeVTLDevicesInput = v.InferOutput<typeof DescribeVTLDevicesInputSchema>

export const DescribeWorkingStorageOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      DiskIds: v.intersect([
        DiskIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of the gateway's local disk IDs that are configured as working storage. Each local disk ID is specified as a string (minimum length of 1 and maximum length of 300). If no local disks are configured as working storage, then the DiskIds array is empty.",
          ),
        ),
      ]),
      WorkingStorageUsedInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total working storage in bytes in use by the gateway. If no working storage is configured for the gateway, this field returns 0.',
          ),
        ),
      ]),
      WorkingStorageAllocatedInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total working storage in bytes allocated for the gateway. If no working storage is configured for the gateway, this field returns 0.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A JSON object containing the following fields:'),
  v.metadata({
    examples: [
      {
        DiskIds: ['pci-0000:03:00.0-scsi-0:0:0:0', 'pci-0000:03:00.0-scsi-0:0:1:0'],
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        WorkingStorageAllocatedInBytes: 2199023255552,
        WorkingStorageUsedInBytes: 789207040,
      },
    ],
  }),
)

export type DescribeWorkingStorageOutput = v.InferOutput<typeof DescribeWorkingStorageOutputSchema>

export const DescribeWorkingStorageInputSchema = v.pipe(
  v.object({ GatewayARN: GatewayARNSchema }),
  v.description('A JSON object containing the Amazon Resource Name (ARN) of the gateway.'),
)

export type DescribeWorkingStorageInput = v.InferOutput<typeof DescribeWorkingStorageInputSchema>

export const DetachVolumeOutputSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the volume that was detached.'),
        ),
      ]),
    }),
  ),
  v.description('AttachVolumeOutput'),
)

export type DetachVolumeOutput = v.InferOutput<typeof DetachVolumeOutputSchema>

export const DetachVolumeInputSchema = v.pipe(
  v.object({
    VolumeARN: v.intersect([
      VolumeARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the volume to detach from the gateway.'),
      ),
    ]),
    ForceDetach: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to forcibly remove the iSCSI connection of the target volume and detach the volume. The default is <code>false</code>. If this value is set to <code>false</code>, you must manually disconnect the iSCSI connection from the target volume.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('AttachVolumeInput'),
)

export type DetachVolumeInput = v.InferOutput<typeof DetachVolumeInputSchema>

export const DisableGatewayOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: v.intersect([
        GatewayARNSchema,
        v.pipe(
          v.any(),
          v.description('The unique Amazon Resource Name (ARN) of the disabled gateway.'),
        ),
      ]),
    }),
  ),
  v.description('DisableGatewayOutput'),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  }),
)

export type DisableGatewayOutput = v.InferOutput<typeof DisableGatewayOutputSchema>

export const DisableGatewayInputSchema = v.pipe(
  v.object({ GatewayARN: GatewayARNSchema }),
  v.description('DisableGatewayInput'),
)

export type DisableGatewayInput = v.InferOutput<typeof DisableGatewayInputSchema>

export const DisassociateFileSystemOutputSchema = v.partial(
  v.object({
    FileSystemAssociationARN: v.intersect([
      FileSystemAssociationARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the deleted file system association.'),
      ),
    ]),
  }),
)

export type DisassociateFileSystemOutput = v.InferOutput<typeof DisassociateFileSystemOutputSchema>

export const DisassociateFileSystemInputSchema = v.object({
  FileSystemAssociationARN: v.intersect([
    FileSystemAssociationARNSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the file system association to be deleted.'),
    ),
  ]),
  ForceDelete: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this value is set to true, the operation disassociates an Amazon FSx file system immediately. It ends all data uploads to the file system, and the file system association enters the <code>FORCE_DELETING</code> status. If this value is set to false, the Amazon FSx file system does not disassociate until all data is uploaded.',
        ),
      ),
    ]),
  ),
})

export type DisassociateFileSystemInput = v.InferOutput<typeof DisassociateFileSystemInputSchema>

export const JoinDomainOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: v.intersect([
        GatewayARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique Amazon Resource Name (ARN) of the gateway that joined the domain.',
          ),
        ),
      ]),
      ActiveDirectoryStatus: v.intersect([
        ActiveDirectoryStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates the status of the gateway as a member of the Active Directory domain.</p> <ul> <li> <p> <code>ACCESS_DENIED</code>: Indicates that the <code>JoinDomain</code> operation failed due to an authentication error.</p> </li> <li> <p> <code>DETACHED</code>: Indicates that gateway is not joined to a domain.</p> </li> <li> <p> <code>JOINED</code>: Indicates that the gateway has successfully joined a domain.</p> </li> <li> <p> <code>JOINING</code>: Indicates that a <code>JoinDomain</code> operation is in progress.</p> </li> <li> <p> <code>NETWORK_ERROR</code>: Indicates that <code>JoinDomain</code> operation failed due to a network or connectivity error.</p> </li> <li> <p> <code>TIMEOUT</code>: Indicates that the <code>JoinDomain</code> operation failed because the operation didn't complete within the allotted time.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code>: Indicates that the <code>JoinDomain</code> operation failed due to another type of error.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('JoinDomainOutput'),
)

export type JoinDomainOutput = v.InferOutput<typeof JoinDomainOutputSchema>

export const OrganizationalUnitSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type OrganizationalUnit = v.InferOutput<typeof OrganizationalUnitSchema>

export const HostSchema = v.pipe(
  v.string(),
  v.regex(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])(:(\d+))?$/),
  v.minCodePoints(6),
  v.maxCodePoints(1024),
)

export type Host = v.InferOutput<typeof HostSchema>

export const HostsSchema = v.array(HostSchema)

export type Hosts = v.InferOutput<typeof HostsSchema>

export const TimeoutInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(3600),
)

export type TimeoutInSeconds = v.InferOutput<typeof TimeoutInSecondsSchema>

export const JoinDomainInputSchema = v.pipe(
  v.object({
    GatewayARN: v.intersect([
      GatewayARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the gateway. Use the <code>ListGateways</code> operation to return a list of gateways for your account and Amazon Web Services Region.',
        ),
      ),
    ]),
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain that you want the gateway to join.')),
    ]),
    OrganizationalUnit: v.optional(
      v.intersect([
        OrganizationalUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The organizational unit (OU) is a container in an Active Directory that can hold users, groups, computers, and other OUs and this parameter specifies the OU that the gateway will join within the AD domain.',
          ),
        ),
      ]),
    ),
    DomainControllers: v.optional(
      v.intersect([
        HostsSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of IPv4 addresses, NetBIOS names, or host names of your domain server. If you need to specify the port number include it after the colon (“:”). For example, <code>mydc.mydomain.com:389</code>.',
          ),
        ),
      ]),
    ),
    TimeoutInSeconds: v.optional(
      v.intersect([
        TimeoutInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time in seconds, in which the <code>JoinDomain</code> operation must complete. The default is 20 seconds.',
          ),
        ),
      ]),
    ),
    UserName: v.intersect([
      DomainUserNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets the user name of user who has permission to add the gateway to the Active Directory domain. The domain user account should be enabled to join computers to the domain. For example, you can use the domain administrator account or an account with delegated permissions to join computers to the domain.',
        ),
      ),
    ]),
    Password: v.intersect([
      DomainUserPasswordSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets the password of the user who has permission to add the gateway to the Active Directory domain.',
        ),
      ),
    ]),
  }),
  v.description('JoinDomainInput'),
)

export type JoinDomainInput = v.InferOutput<typeof JoinDomainInputSchema>

export const MinimumNumTapesSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))

export type MinimumNumTapes = v.InferOutput<typeof MinimumNumTapesSchema>

export const AutomaticTapeCreationRuleSchema = v.pipe(
  v.object({
    TapeBarcodePrefix: v.intersect([
      TapeBarcodePrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A prefix that you append to the barcode of the virtual tape that you are creating. This prefix makes the barcode unique.</p> <note> <p>The prefix must be 1-4 characters in length and must be one of the uppercase letters from A to Z.</p> </note>',
        ),
      ),
    ]),
    PoolId: v.intersect([
      PoolIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the Amazon S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
        ),
      ),
    ]),
    TapeSizeInBytes: v.intersect([
      TapeSizeSchema,
      v.pipe(v.any(), v.description('The size, in bytes, of the virtual tape capacity.')),
    ]),
    MinimumNumTapes: v.intersect([
      MinimumNumTapesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of available virtual tapes that the gateway maintains at all times. If the number of tapes on the gateway goes below this value, the gateway creates as many new tapes as are needed to have <code>MinimumNumTapes</code> on the gateway. For more information about automatic tape creation, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/GettingStartedCreateTapes.html#CreateTapesAutomatically">Creating Tapes Automatically</a>.',
        ),
      ),
    ]),
    Worm: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> to indicate that tapes are to be archived as write-once-read-many (WORM). Set to <code>false</code> when WORM is not enabled for tapes.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An automatic tape creation policy consists of automatic tape creation rules where each rule defines when and how to create new tapes. For more information about automatic tape creation, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/GettingStartedCreateTapes.html#CreateTapesAutomatically">Creating Tapes Automatically</a>.',
  ),
)

export type AutomaticTapeCreationRule = v.InferOutput<typeof AutomaticTapeCreationRuleSchema>

export const AutomaticTapeCreationRulesSchema = v.pipe(
  v.array(AutomaticTapeCreationRuleSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type AutomaticTapeCreationRules = v.InferOutput<typeof AutomaticTapeCreationRulesSchema>

export const AutomaticTapeCreationPolicyInfoSchema = v.pipe(
  v.partial(
    v.object({
      AutomaticTapeCreationRules: v.intersect([
        AutomaticTapeCreationRulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An automatic tape creation policy consists of a list of automatic tape creation rules. This returns the rules that determine when and how to automatically create new tapes.',
          ),
        ),
      ]),
      GatewayARN: GatewayARNSchema,
    }),
  ),
  v.description(
    "Information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
  ),
)

export type AutomaticTapeCreationPolicyInfo = v.InferOutput<
  typeof AutomaticTapeCreationPolicyInfoSchema
>

export const AutomaticTapeCreationPolicyInfosSchema = v.array(AutomaticTapeCreationPolicyInfoSchema)

export type AutomaticTapeCreationPolicyInfos = v.InferOutput<
  typeof AutomaticTapeCreationPolicyInfosSchema
>

export const ListAutomaticTapeCreationPoliciesOutputSchema = v.partial(
  v.object({
    AutomaticTapeCreationPolicyInfos: v.intersect([
      AutomaticTapeCreationPolicyInfosSchema,
      v.pipe(
        v.any(),
        v.description(
          "Gets a listing of information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
        ),
      ),
    ]),
  }),
)

export type ListAutomaticTapeCreationPoliciesOutput = v.InferOutput<
  typeof ListAutomaticTapeCreationPoliciesOutputSchema
>

export const ListAutomaticTapeCreationPoliciesInputSchema = v.partial(
  v.object({ GatewayARN: GatewayARNSchema }),
)

export type ListAutomaticTapeCreationPoliciesInput = v.InferOutput<
  typeof ListAutomaticTapeCreationPoliciesInputSchema
>

export const FileShareTypeSchema = v.pipe(
  v.picklist(['NFS', 'SMB']),
  v.description('The type of the file share.'),
)

export type FileShareType = v.InferOutput<typeof FileShareTypeSchema>

export const FileShareInfoSchema = v.pipe(
  v.partial(
    v.object({
      FileShareType: FileShareTypeSchema,
      FileShareARN: FileShareARNSchema,
      FileShareId: FileShareIdSchema,
      FileShareStatus: FileShareStatusSchema,
      GatewayARN: GatewayARNSchema,
    }),
  ),
  v.description('Describes a file share. Only supported S3 File Gateway.'),
)

export type FileShareInfo = v.InferOutput<typeof FileShareInfoSchema>

export const FileShareInfoListSchema = v.array(FileShareInfoSchema)

export type FileShareInfoList = v.InferOutput<typeof FileShareInfoListSchema>

export const ListFileSharesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the request includes <code>Marker</code>, the response returns that value in this field.',
          ),
        ),
      ]),
      NextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a value is present, there are more file shares to return. In a subsequent request, use <code>NextMarker</code> as the value for <code>Marker</code> to retrieve the next set of file shares.',
          ),
        ),
      ]),
      FileShareInfoList: v.intersect([
        FileShareInfoListSchema,
        v.pipe(
          v.any(),
          v.description("An array of information about the S3 File Gateway's file shares."),
        ),
      ]),
    }),
  ),
  v.description('ListFileShareOutput'),
)

export type ListFileSharesOutput = v.InferOutput<typeof ListFileSharesOutputSchema>

export const ListFileSharesInputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: v.intersect([
        GatewayARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the gateway whose file shares you want to list. If this field is not present, all file shares under your account are listed.',
          ),
        ),
      ]),
      Limit: v.intersect([
        PositiveIntObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of file shares to return in the response. The value must be an integer with a value greater than zero. Optional.',
          ),
        ),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Opaque pagination token returned from a previous ListFileShares operation. If present, <code>Marker</code> specifies where to continue the list from after a previous call to ListFileShares. Optional.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListFileShareInput'),
)

export type ListFileSharesInput = v.InferOutput<typeof ListFileSharesInputSchema>

export const FileSystemAssociationIdSchema = v.pipe(
  v.string(),
  v.minCodePoints(10),
  v.maxCodePoints(30),
)

export type FileSystemAssociationId = v.InferOutput<typeof FileSystemAssociationIdSchema>

export const FileSystemAssociationSummarySchema = v.pipe(
  v.partial(
    v.object({
      FileSystemAssociationId: v.intersect([
        FileSystemAssociationIdSchema,
        v.pipe(v.any(), v.description('The ID of the file system association.')),
      ]),
      FileSystemAssociationARN: v.intersect([
        FileSystemAssociationARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the file system association.'),
        ),
      ]),
      FileSystemAssociationStatus: v.intersect([
        FileSystemAssociationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the file share. Valid Values: <code>AVAILABLE</code> | <code>CREATING</code> | <code>DELETING</code> | <code>FORCE_DELETING</code> | <code>UPDATING</code> | <code>ERROR</code> ',
          ),
        ),
      ]),
      GatewayARN: GatewayARNSchema,
    }),
  ),
  v.description(
    'Gets the summary returned by <code>ListFileSystemAssociation</code>, which is a summary of a created file system association.',
  ),
)

export type FileSystemAssociationSummary = v.InferOutput<typeof FileSystemAssociationSummarySchema>

export const FileSystemAssociationSummaryListSchema = v.array(FileSystemAssociationSummarySchema)

export type FileSystemAssociationSummaryList = v.InferOutput<
  typeof FileSystemAssociationSummaryListSchema
>

export const ListFileSystemAssociationsOutputSchema = v.partial(
  v.object({
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the request includes <code>Marker</code>, the response returns that value in this field.',
        ),
      ),
    ]),
    NextMarker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a value is present, there are more file system associations to return. In a subsequent request, use <code>NextMarker</code> as the value for <code>Marker</code> to retrieve the next set of file system associations.',
        ),
      ),
    ]),
    FileSystemAssociationSummaryList: v.intersect([
      FileSystemAssociationSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of information about the Amazon FSx gateway's file system associations.",
        ),
      ),
    ]),
  }),
)

export type ListFileSystemAssociationsOutput = v.InferOutput<
  typeof ListFileSystemAssociationsOutputSchema
>

export const ListFileSystemAssociationsInputSchema = v.partial(
  v.object({
    GatewayARN: GatewayARNSchema,
    Limit: v.intersect([
      PositiveIntObjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of file system associations to return in the response. If present, <code>Limit</code> must be an integer with a value greater than zero. Optional.',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Opaque pagination token returned from a previous <code>ListFileSystemAssociations</code> operation. If present, <code>Marker</code> specifies where to continue the list from after a previous call to <code>ListFileSystemAssociations</code>. Optional.',
        ),
      ),
    ]),
  }),
)

export type ListFileSystemAssociationsInput = v.InferOutput<
  typeof ListFileSystemAssociationsInputSchema
>

export const GatewayOperationalStateSchema = v.pipe(
  v.string(),
  v.minCodePoints(2),
  v.maxCodePoints(25),
)

export type GatewayOperationalState = v.InferOutput<typeof GatewayOperationalStateSchema>

export const GatewayInfoSchema = v.pipe(
  v.partial(
    v.object({
      GatewayId: v.intersect([
        GatewayIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.',
          ),
        ),
      ]),
      GatewayARN: v.intersect([
        GatewayARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
          ),
        ),
      ]),
      GatewayType: v.intersect([
        GatewayTypeSchema,
        v.pipe(v.any(), v.description('The type of the gateway.')),
      ]),
      GatewayOperationalState: v.intersect([
        GatewayOperationalStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the gateway.</p> <p>Valid Values: <code>DISABLED</code> | <code>ACTIVE</code> </p>',
          ),
        ),
      ]),
      GatewayName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the gateway.')),
      ]),
      Ec2InstanceId: v.intersect([
        Ec2InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon EC2 instance that was used to launch the gateway.'),
        ),
      ]),
      Ec2InstanceRegion: v.intersect([
        Ec2InstanceRegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region where the Amazon EC2 instance is located.'),
        ),
      ]),
      HostEnvironment: v.intersect([
        HostEnvironmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of hardware or software platform on which the gateway is running.',
          ),
        ),
      ]),
      HostEnvironmentId: v.intersect([
        HostEnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the specific instance of the host platform running the gateway. This value is only available for certain host environments, and its format depends on the host environment type.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a gateway object.'),
)

export type GatewayInfo = v.InferOutput<typeof GatewayInfoSchema>

export const GatewaysSchema = v.array(GatewayInfoSchema)

export type Gateways = v.InferOutput<typeof GatewaysSchema>

export const ListGatewaysOutputSchema = v.pipe(
  v.partial(
    v.object({
      Gateways: v.intersect([
        GatewaysSchema,
        v.pipe(v.any(), v.description('An array of <a>GatewayInfo</a> objects.')),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use the marker in your next request to fetch the next set of gateways in the list. If there are no more gateways to list, this field does not appear in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Gateways: [
          { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
          { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-23A4567C' },
        ],
        Marker: '1',
      },
    ],
  }),
)

export type ListGatewaysOutput = v.InferOutput<typeof ListGatewaysOutputSchema>

export const ListGatewaysInputSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin the returned list of gateways.',
          ),
        ),
      ]),
      Limit: v.intersect([
        PositiveIntObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies that the list of gateways returned be limited to the specified number of items.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A JSON object containing zero or more of the following fields:</p> <ul> <li> <p> <a>ListGatewaysInput$Limit</a> </p> </li> <li> <p> <a>ListGatewaysInput$Marker</a> </p> </li> </ul>',
  ),
)

export type ListGatewaysInput = v.InferOutput<typeof ListGatewaysInputSchema>

export const DiskAllocationTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(100)),
  v.description(
    '<p>One of the <code>DiskAllocationType</code> enumeration values that identifies how a local disk is used.</p> <p>Valid Values: <code>UPLOAD_BUFFER</code> | <code>CACHE_STORAGE</code> </p>',
  ),
)

export type DiskAllocationType = v.InferOutput<typeof DiskAllocationTypeSchema>

export const DiskAttributeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type DiskAttribute = v.InferOutput<typeof DiskAttributeSchema>

export const DiskAttributeListSchema = v.pipe(
  v.pipe(v.array(DiskAttributeSchema), v.minLength(0), v.maxLength(10)),
  v.description('A list of values that represents attributes of a local disk.'),
)

export type DiskAttributeList = v.InferOutput<typeof DiskAttributeListSchema>

export const DiskSchema = v.pipe(
  v.partial(
    v.object({
      DiskId: v.intersect([
        DiskIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique device ID or other distinguishing data that identifies a local disk.',
          ),
        ),
      ]),
      DiskPath: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The path of a local disk in the gateway virtual machine (VM).'),
        ),
      ]),
      DiskNode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The device node of a local disk as assigned by the virtualization environment.',
          ),
        ),
      ]),
      DiskStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A value that represents the status of a local disk.')),
      ]),
      DiskSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The local disk size in bytes.')),
      ]),
      DiskAllocationType: DiskAllocationTypeSchema,
      DiskAllocationResource: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The iSCSI qualified name (IQN) that is defined for a disk. This field is not included in the response if the local disk is not defined as an iSCSI target. The format of this field is <i>targetIqn::LUNNumber::region-volumeId</i>.',
          ),
        ),
      ]),
      DiskAttributeList: DiskAttributeListSchema,
    }),
  ),
  v.description("Represents a gateway's local disk."),
)

export type Disk = v.InferOutput<typeof DiskSchema>

export const DisksSchema = v.array(DiskSchema)

export type Disks = v.InferOutput<typeof DisksSchema>

export const ListLocalDisksOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      Disks: v.intersect([
        DisksSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListLocalDisksOutput$Disks</a> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListLocalDisksOutput = v.InferOutput<typeof ListLocalDisksOutputSchema>

export const ListLocalDisksInputSchema = v.pipe(
  v.object({ GatewayARN: GatewayARNSchema }),
  v.description('A JSON object containing the Amazon Resource Name (ARN) of the gateway.'),
)

export type ListLocalDisksInput = v.InferOutput<typeof ListLocalDisksInputSchema>

export const ListTagsForResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
          ),
        ),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to stop returning the list of tags.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('An array that contains the tags for the specified resource.'),
        ),
      ]),
    }),
  ),
  v.description('ListTagsForResourceOutput'),
  v.metadata({
    examples: [
      {
        Marker: '1',
        ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B',
        Tags: [{ Key: 'Dev Gatgeway Region', Value: 'East Coast' }],
      },
    ],
  }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
        ),
      ),
    ]),
    Marker: v.optional(
      v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin returning the list of tags.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PositiveIntObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies that the list of tags returned be limited to the specified number of items.',
          ),
        ),
      ]),
    ),
  }),
  v.description('ListTagsForResourceInput'),
)

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const PoolStatusSchema = v.picklist(['ACTIVE', 'DELETED'])

export type PoolStatus = v.InferOutput<typeof PoolStatusSchema>

export const PoolInfoSchema = v.pipe(
  v.partial(
    v.object({
      PoolARN: v.intersect([
        PoolARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the custom tape pool. Use the <a>ListTapePools</a> operation to return a list of custom tape pools for your account and Amazon Web Services Region.',
          ),
        ),
      ]),
      PoolName: v.intersect([
        PoolNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the custom tape pool. <code>PoolName</code> can use all ASCII characters, except '/' and '\\'.",
          ),
        ),
      ]),
      StorageClass: v.intersect([
        TapeStorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The storage class that is associated with the custom pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
          ),
        ),
      ]),
      RetentionLockType: v.intersect([
        RetentionLockTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tape retention lock type, which can be configured in two modes. When configured in governance mode, Amazon Web Services accounts with specific IAM permissions are authorized to remove the tape retention lock from archived virtual tapes. When configured in compliance mode, the tape retention lock cannot be removed by any user, including the root Amazon Web Services account.',
          ),
        ),
      ]),
      RetentionLockTimeInDays: v.intersect([
        RetentionLockTimeInDaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tape retention lock time is set in days. Tape retention lock can be enabled for up to 100 years (36,500 days).',
          ),
        ),
      ]),
      PoolStatus: v.intersect([
        PoolStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Status of the custom tape pool. Pool can be <code>ACTIVE</code> or <code>DELETED</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a custom tape pool.'),
)

export type PoolInfo = v.InferOutput<typeof PoolInfoSchema>

export const PoolInfosSchema = v.array(PoolInfoSchema)

export type PoolInfos = v.InferOutput<typeof PoolInfosSchema>

export const ListTapePoolsOutputSchema = v.partial(
  v.object({
    PoolInfos: v.intersect([
      PoolInfosSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>PoolInfo</code> objects, where each object describes a single custom tape pool. If there are no custom tape pools, the <code>PoolInfos</code> is an empty array. ',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that indicates the position at which to begin the returned list of tape pools. Use the marker in your next request to continue pagination of tape pools. If there are no more tape pools to list, this element does not appear in the response body. ',
        ),
      ),
    ]),
  }),
)

export type ListTapePoolsOutput = v.InferOutput<typeof ListTapePoolsOutputSchema>

export const PoolARNsSchema = v.array(PoolARNSchema)

export type PoolARNs = v.InferOutput<typeof PoolARNsSchema>

export const ListTapePoolsInputSchema = v.partial(
  v.object({
    PoolARNs: v.intersect([
      PoolARNsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of each of the custom tape pools you want to list. If you don't specify a custom tape pool ARN, the response lists all custom tape pools. ",
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that indicates the position at which to begin the returned list of tape pools.',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntObjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional number limit for the tape pools in the list returned by this call.',
        ),
      ),
    ]),
  }),
)

export type ListTapePoolsInput = v.InferOutput<typeof ListTapePoolsInputSchema>

export const TapeInfoSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of a virtual tape.')),
      ]),
      TapeBarcode: v.intersect([
        TapeBarcodeSchema,
        v.pipe(v.any(), v.description('The barcode that identifies a specific virtual tape.')),
      ]),
      TapeSizeInBytes: v.intersect([
        TapeSizeSchema,
        v.pipe(v.any(), v.description('The size, in bytes, of a virtual tape.')),
      ]),
      TapeStatus: v.intersect([
        TapeStatusSchema,
        v.pipe(v.any(), v.description('The status of the tape.')),
      ]),
      GatewayARN: v.intersect([
        GatewayARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
          ),
        ),
      ]),
      PoolId: v.intersect([
        PoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
          ),
        ),
      ]),
      RetentionStartDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description('The date that the tape became subject to tape retention lock.'),
        ),
      ]),
      PoolEntryDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the tape entered the custom tape pool with tape retention lock enabled.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a virtual tape.'),
)

export type TapeInfo = v.InferOutput<typeof TapeInfoSchema>

export const TapeInfosSchema = v.pipe(
  v.array(TapeInfoSchema),
  v.description(
    'An array of <a>TapeInfo</a> objects, where each object describes a single tape. If there are no tapes in the tape library or VTS, then the <code>TapeInfos</code> is an empty array.',
  ),
)

export type TapeInfos = v.InferOutput<typeof TapeInfosSchema>

export const ListTapesOutputSchema = v.pipe(
  v.partial(
    v.object({
      TapeInfos: TapeInfosSchema,
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates the position at which to begin returning the next list of tapes. Use the marker in your next request to continue pagination of tapes. If there are no more tapes to list, this element does not appear in the response body.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListTapesOutput$Marker</a> </p> </li> <li> <p> <a>ListTapesOutput$VolumeInfos</a> </p> </li> </ul>',
  ),
)

export type ListTapesOutput = v.InferOutput<typeof ListTapesOutputSchema>

export const ListTapesInputSchema = v.pipe(
  v.partial(
    v.object({
      TapeARNs: TapeARNsSchema,
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates the position at which to begin the returned list of tapes.',
          ),
        ),
      ]),
      Limit: v.intersect([
        PositiveIntObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional number limit for the tapes in the list returned by this call.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListTapesInput$Limit</a> </p> </li> <li> <p> <a>ListTapesInput$Marker</a> </p> </li> <li> <p> <a>ListTapesInput$TapeARNs</a> </p> </li> </ul>',
  ),
)

export type ListTapesInput = v.InferOutput<typeof ListTapesInputSchema>

export const InitiatorSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type Initiator = v.InferOutput<typeof InitiatorSchema>

export const InitiatorsSchema = v.array(InitiatorSchema)

export type Initiators = v.InferOutput<typeof InitiatorsSchema>

export const ListVolumeInitiatorsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Initiators: v.intersect([
        InitiatorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The host names and port numbers of all iSCSI initiators that are connected to the gateway.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListVolumeInitiatorsOutput'),
)

export type ListVolumeInitiatorsOutput = v.InferOutput<typeof ListVolumeInitiatorsOutputSchema>

export const ListVolumeInitiatorsInputSchema = v.pipe(
  v.object({
    VolumeARN: v.intersect([
      VolumeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes for the gateway.',
        ),
      ),
    ]),
  }),
  v.description('ListVolumeInitiatorsInput'),
)

export type ListVolumeInitiatorsInput = v.InferOutput<typeof ListVolumeInitiatorsInputSchema>

export const VolumeRecoveryPointInfoSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the volume target.')),
      ]),
      VolumeSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size of the volume in bytes.')),
      ]),
      VolumeUsageInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The size of the data stored on the volume in bytes.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> </note>',
          ),
        ),
      ]),
      VolumeRecoveryPointTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the recovery point was taken.')),
      ]),
    }),
  ),
  v.description('Describes a storage volume recovery point object.'),
)

export type VolumeRecoveryPointInfo = v.InferOutput<typeof VolumeRecoveryPointInfoSchema>

export const VolumeRecoveryPointInfosSchema = v.array(VolumeRecoveryPointInfoSchema)

export type VolumeRecoveryPointInfos = v.InferOutput<typeof VolumeRecoveryPointInfosSchema>

export const ListVolumeRecoveryPointsOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      VolumeRecoveryPointInfos: v.intersect([
        VolumeRecoveryPointInfosSchema,
        v.pipe(v.any(), v.description('An array of <a>VolumeRecoveryPointInfo</a> objects.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListVolumeRecoveryPointsOutput = v.InferOutput<
  typeof ListVolumeRecoveryPointsOutputSchema
>

export const ListVolumeRecoveryPointsInputSchema = v.object({ GatewayARN: GatewayARNSchema })

export type ListVolumeRecoveryPointsInput = v.InferOutput<
  typeof ListVolumeRecoveryPointsInputSchema
>

export const VolumeInfoSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) for the storage volume. For example, the following is a valid ARN:</p> <p> <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB</code> </p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
          ),
        ),
      ]),
      VolumeId: v.intersect([
        VolumeIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier assigned to the volume. This ID becomes part of the volume Amazon Resource Name (ARN), which you use as input for other operations.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
          ),
        ),
      ]),
      GatewayARN: GatewayARNSchema,
      GatewayId: v.intersect([
        GatewayIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
          ),
        ),
      ]),
      VolumeType: v.intersect([
        VolumeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'One of the VolumeType enumeration values describing the type of the volume.',
          ),
        ),
      ]),
      VolumeSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The size of the volume in bytes.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
          ),
        ),
      ]),
      VolumeAttachmentStatus: v.intersect([
        VolumeAttachmentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'One of the VolumeStatus values that indicates the state of the storage volume.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a storage volume object.'),
)

export type VolumeInfo = v.InferOutput<typeof VolumeInfoSchema>

export const VolumeInfosSchema = v.array(VolumeInfoSchema)

export type VolumeInfos = v.InferOutput<typeof VolumeInfosSchema>

export const ListVolumesOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use the marker in your next request to continue pagination of iSCSI volumes. If there are no more volumes to list, this field does not appear in the response body.',
          ),
        ),
      ]),
      VolumeInfos: v.intersect([
        VolumeInfosSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <a>VolumeInfo</a> objects, where each object describes an iSCSI volume. If no volumes are defined for the gateway, then <code>VolumeInfos</code> is an empty array "[]".',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListVolumesOutput$Marker</a> </p> </li> <li> <p> <a>ListVolumesOutput$VolumeInfos</a> </p> </li> </ul>',
  ),
  v.metadata({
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
  }),
)

export type ListVolumesOutput = v.InferOutput<typeof ListVolumesOutputSchema>

export const ListVolumesInputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates the position at which to begin the returned list of volumes. Obtain the marker from the response of a previous List iSCSI Volumes request.',
          ),
        ),
      ]),
      Limit: v.intersect([
        PositiveIntObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies that the list of volumes returned be limited to the specified number of items.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListVolumesInput$Limit</a> </p> </li> <li> <p> <a>ListVolumesInput$Marker</a> </p> </li> </ul>',
  ),
)

export type ListVolumesInput = v.InferOutput<typeof ListVolumesInputSchema>

export const NotificationIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.description(
    'The randomly generated ID of the notification that was sent. This ID is in UUID format.',
  ),
)

export type NotificationId = v.InferOutput<typeof NotificationIdSchema>

export const NotifyWhenUploadedOutputSchema = v.partial(
  v.object({ FileShareARN: FileShareARNSchema, NotificationId: NotificationIdSchema }),
)

export type NotifyWhenUploadedOutput = v.InferOutput<typeof NotifyWhenUploadedOutputSchema>

export const NotifyWhenUploadedInputSchema = v.object({ FileShareARN: FileShareARNSchema })

export type NotifyWhenUploadedInput = v.InferOutput<typeof NotifyWhenUploadedInputSchema>

export const RefreshCacheOutputSchema = v.pipe(
  v.partial(v.object({ FileShareARN: FileShareARNSchema, NotificationId: NotificationIdSchema })),
  v.description('RefreshCacheOutput'),
)

export type RefreshCacheOutput = v.InferOutput<typeof RefreshCacheOutputSchema>

export const FolderSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Folder = v.InferOutput<typeof FolderSchema>

export const FolderListSchema = v.pipe(v.array(FolderSchema), v.minLength(1), v.maxLength(50))

export type FolderList = v.InferOutput<typeof FolderListSchema>

export const RefreshCacheInputSchema = v.pipe(
  v.object({
    FileShareARN: v.intersect([
      FileShareARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the file share you want to refresh.'),
      ),
    ]),
    FolderList: v.optional(
      v.intersect([
        FolderListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A comma-separated list of the paths of folders to refresh in the cache. The default is [<code>"/"</code>]. The default refreshes objects and folders at the root of the Amazon S3 bucket. If <code>Recursive</code> is set to <code>true</code>, the entire S3 bucket that the file share has access to is refreshed.',
          ),
        ),
      ]),
    ),
    Recursive: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that specifies whether to recursively refresh folders in the cache. The refresh includes folders that were in the cache the last time the gateway listed the folder's contents. If this value set to <code>true</code>, each folder that is listed in <code>FolderList</code> is recursively updated. Otherwise, subfolders listed in <code>FolderList</code> are not refreshed. Only objects that are in folders listed directly under <code>FolderList</code> are found and used for the update. The default is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('RefreshCacheInput'),
)

export type RefreshCacheInput = v.InferOutput<typeof RefreshCacheInputSchema>

export const RemoveTagsFromResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource that the tags were removed from.',
          ),
        ),
      ]),
    }),
  ),
  v.description('RemoveTagsFromResourceOutput'),
  v.metadata({
    examples: [
      { ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    ],
  }),
)

export type RemoveTagsFromResourceOutput = v.InferOutput<typeof RemoveTagsFromResourceOutputSchema>

export const TagKeysSchema = v.array(TagKeySchema)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const RemoveTagsFromResourceInputSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource you want to remove the tags from.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeysSchema,
      v.pipe(
        v.any(),
        v.description(
          'The keys of the tags you want to remove from the specified resource. A tag is composed of a key-value pair.',
        ),
      ),
    ]),
  }),
  v.description('RemoveTagsFromResourceInput'),
)

export type RemoveTagsFromResourceInput = v.InferOutput<typeof RemoveTagsFromResourceInputSchema>

export const ResetCacheOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-13B4567C' },
    ],
  }),
)

export type ResetCacheOutput = v.InferOutput<typeof ResetCacheOutputSchema>

export const ResetCacheInputSchema = v.object({ GatewayARN: GatewayARNSchema })

export type ResetCacheInput = v.InferOutput<typeof ResetCacheInputSchema>

export const RetrieveTapeArchiveOutputSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the retrieved virtual tape.'),
        ),
      ]),
    }),
  ),
  v.description('RetrieveTapeArchiveOutput'),
  v.metadata({
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST0AA2AF' }],
  }),
)

export type RetrieveTapeArchiveOutput = v.InferOutput<typeof RetrieveTapeArchiveOutputSchema>

export const RetrieveTapeArchiveInputSchema = v.pipe(
  v.object({
    TapeARN: v.intersect([
      TapeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the virtual tape you want to retrieve from the virtual tape shelf (VTS).',
        ),
      ),
    ]),
    GatewayARN: v.intersect([
      GatewayARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the gateway you want to retrieve the virtual tape to. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.</p> <p>You retrieve archived virtual tapes to only one gateway and the gateway must be a tape gateway.</p>',
        ),
      ),
    ]),
  }),
  v.description('RetrieveTapeArchiveInput'),
)

export type RetrieveTapeArchiveInput = v.InferOutput<typeof RetrieveTapeArchiveInputSchema>

export const RetrieveTapeRecoveryPointOutputSchema = v.pipe(
  v.partial(
    v.object({
      TapeARN: v.intersect([
        TapeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the virtual tape for which the recovery point was retrieved.',
          ),
        ),
      ]),
    }),
  ),
  v.description('RetrieveTapeRecoveryPointOutput'),
  v.metadata({
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST0AA2AF' }],
  }),
)

export type RetrieveTapeRecoveryPointOutput = v.InferOutput<
  typeof RetrieveTapeRecoveryPointOutputSchema
>

export const RetrieveTapeRecoveryPointInputSchema = v.pipe(
  v.object({
    TapeARN: v.intersect([
      TapeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the virtual tape for which you want to retrieve the recovery point.',
        ),
      ),
    ]),
    GatewayARN: GatewayARNSchema,
  }),
  v.description('RetrieveTapeRecoveryPointInput'),
)

export type RetrieveTapeRecoveryPointInput = v.InferOutput<
  typeof RetrieveTapeRecoveryPointInputSchema
>

export const SetLocalConsolePasswordOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    ],
  }),
)

export type SetLocalConsolePasswordOutput = v.InferOutput<
  typeof SetLocalConsolePasswordOutputSchema
>

export const LocalConsolePasswordSchema = v.pipe(
  v.string(),
  v.regex(/^[ -~]+$/),
  v.minCodePoints(6),
  v.maxCodePoints(512),
)

export type LocalConsolePassword = v.InferOutput<typeof LocalConsolePasswordSchema>

export const SetLocalConsolePasswordInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    LocalConsolePassword: v.intersect([
      LocalConsolePasswordSchema,
      v.pipe(v.any(), v.description('The password you want to set for your VM local console.')),
    ]),
  }),
  v.description('SetLocalConsolePasswordInput'),
)

export type SetLocalConsolePasswordInput = v.InferOutput<typeof SetLocalConsolePasswordInputSchema>

export const SetSMBGuestPasswordOutputSchema = v.partial(v.object({ GatewayARN: GatewayARNSchema }))

export type SetSMBGuestPasswordOutput = v.InferOutput<typeof SetSMBGuestPasswordOutputSchema>

export const SMBGuestPasswordSchema = v.pipe(
  v.string(),
  v.regex(/^[ -~]+$/),
  v.minCodePoints(6),
  v.maxCodePoints(512),
)

export type SMBGuestPassword = v.InferOutput<typeof SMBGuestPasswordSchema>

export const SetSMBGuestPasswordInputSchema = v.pipe(
  v.object({
    GatewayARN: v.intersect([
      GatewayARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the S3 File Gateway the SMB file share is associated with.',
        ),
      ),
    ]),
    Password: v.intersect([
      SMBGuestPasswordSchema,
      v.pipe(v.any(), v.description('The password that you want to set for your SMB server.')),
    ]),
  }),
  v.description('SetSMBGuestPasswordInput'),
)

export type SetSMBGuestPasswordInput = v.InferOutput<typeof SetSMBGuestPasswordInputSchema>

export const ShutdownGatewayOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was shut down.',
  ),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    ],
  }),
)

export type ShutdownGatewayOutput = v.InferOutput<typeof ShutdownGatewayOutputSchema>

export const ShutdownGatewayInputSchema = v.pipe(
  v.object({ GatewayARN: GatewayARNSchema }),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway to shut down.',
  ),
)

export type ShutdownGatewayInput = v.InferOutput<typeof ShutdownGatewayInputSchema>

export const StartAvailabilityMonitorTestOutputSchema = v.partial(
  v.object({ GatewayARN: GatewayARNSchema }),
)

export type StartAvailabilityMonitorTestOutput = v.InferOutput<
  typeof StartAvailabilityMonitorTestOutputSchema
>

export const StartAvailabilityMonitorTestInputSchema = v.object({ GatewayARN: GatewayARNSchema })

export type StartAvailabilityMonitorTestInput = v.InferOutput<
  typeof StartAvailabilityMonitorTestInputSchema
>

export const StartGatewayOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was restarted.',
  ),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    ],
  }),
)

export type StartGatewayOutput = v.InferOutput<typeof StartGatewayOutputSchema>

export const StartGatewayInputSchema = v.pipe(
  v.object({ GatewayARN: GatewayARNSchema }),
  v.description('A JSON object containing the Amazon Resource Name (ARN) of the gateway to start.'),
)

export type StartGatewayInput = v.InferOutput<typeof StartGatewayInputSchema>

export const UpdateAutomaticTapeCreationPolicyOutputSchema = v.partial(
  v.object({ GatewayARN: GatewayARNSchema }),
)

export type UpdateAutomaticTapeCreationPolicyOutput = v.InferOutput<
  typeof UpdateAutomaticTapeCreationPolicyOutputSchema
>

export const UpdateAutomaticTapeCreationPolicyInputSchema = v.object({
  AutomaticTapeCreationRules: v.intersect([
    AutomaticTapeCreationRulesSchema,
    v.pipe(
      v.any(),
      v.description(
        'An automatic tape creation policy consists of a list of automatic tape creation rules. The rules determine when and how to automatically create new tapes.',
      ),
    ),
  ]),
  GatewayARN: GatewayARNSchema,
})

export type UpdateAutomaticTapeCreationPolicyInput = v.InferOutput<
  typeof UpdateAutomaticTapeCreationPolicyInputSchema
>

export const UpdateBandwidthRateLimitOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose throttle information was updated.',
  ),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  }),
)

export type UpdateBandwidthRateLimitOutput = v.InferOutput<
  typeof UpdateBandwidthRateLimitOutputSchema
>

export const UpdateBandwidthRateLimitInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    AverageUploadRateLimitInBitsPerSec: v.optional(
      v.intersect([
        BandwidthUploadRateLimitSchema,
        v.pipe(
          v.any(),
          v.description('The average upload bandwidth rate limit in bits per second.'),
        ),
      ]),
    ),
    AverageDownloadRateLimitInBitsPerSec: v.optional(
      v.intersect([
        BandwidthDownloadRateLimitSchema,
        v.pipe(
          v.any(),
          v.description('The average download bandwidth rate limit in bits per second.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageDownloadRateLimitInBitsPerSec</a> </p> </li> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageUploadRateLimitInBitsPerSec</a> </p> </li> </ul>',
  ),
)

export type UpdateBandwidthRateLimitInput = v.InferOutput<
  typeof UpdateBandwidthRateLimitInputSchema
>

export const UpdateBandwidthRateLimitScheduleOutputSchema = v.partial(
  v.object({ GatewayARN: GatewayARNSchema }),
)

export type UpdateBandwidthRateLimitScheduleOutput = v.InferOutput<
  typeof UpdateBandwidthRateLimitScheduleOutputSchema
>

export const UpdateBandwidthRateLimitScheduleInputSchema = v.object({
  GatewayARN: GatewayARNSchema,
  BandwidthRateLimitIntervals: v.intersect([
    BandwidthRateLimitIntervalsSchema,
    v.pipe(
      v.any(),
      v.description(
        ' An array containing bandwidth rate limit schedule intervals for a gateway. When no bandwidth rate limit intervals have been scheduled, the array is empty. ',
      ),
    ),
  ]),
})

export type UpdateBandwidthRateLimitScheduleInput = v.InferOutput<
  typeof UpdateBandwidthRateLimitScheduleInputSchema
>

export const UpdateChapCredentialsOutputSchema = v.pipe(
  v.partial(
    v.object({
      TargetARN: v.intersect([
        TargetARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the target. This is the same target specified in the request.',
          ),
        ),
      ]),
      InitiatorName: v.intersect([
        IqnNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The iSCSI initiator that connects to the target. This is the same initiator name specified in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A JSON object containing the following fields:'),
  v.metadata({
    examples: [
      {
        InitiatorName: 'iqn.1991-05.com.microsoft:computername.domain.example.com',
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
      },
    ],
  }),
)

export type UpdateChapCredentialsOutput = v.InferOutput<typeof UpdateChapCredentialsOutputSchema>

export const UpdateChapCredentialsInputSchema = v.pipe(
  v.object({
    TargetARN: v.intersect([
      TargetARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return the TargetARN for specified VolumeARN.',
        ),
      ),
    ]),
    SecretToAuthenticateInitiator: v.intersect([
      ChapSecretSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.</p> <note> <p>The secret key must be between 12 and 16 bytes when encoded in UTF-8.</p> </note>',
        ),
      ),
    ]),
    InitiatorName: v.intersect([
      IqnNameSchema,
      v.pipe(v.any(), v.description('The iSCSI initiator that connects to the target.')),
    ]),
    SecretToAuthenticateTarget: v.optional(
      v.intersect([
        ChapSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g. Windows client).</p> <p>Byte constraints: Minimum bytes of 12. Maximum bytes of 16.</p> <note> <p>The secret key must be between 12 and 16 bytes when encoded in UTF-8.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateInitiator</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateTarget</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
  ),
)

export type UpdateChapCredentialsInput = v.InferOutput<typeof UpdateChapCredentialsInputSchema>

export const UpdateFileSystemAssociationOutputSchema = v.partial(
  v.object({
    FileSystemAssociationARN: v.intersect([
      FileSystemAssociationARNSchema,
      v.pipe(v.any(), v.description('The ARN of the updated file system association.')),
    ]),
  }),
)

export type UpdateFileSystemAssociationOutput = v.InferOutput<
  typeof UpdateFileSystemAssociationOutputSchema
>

export const UpdateFileSystemAssociationInputSchema = v.object({
  FileSystemAssociationARN: v.intersect([
    FileSystemAssociationARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the file system association that you want to update.',
      ),
    ),
  ]),
  UserName: v.optional(
    v.intersect([
      DomainUserNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user name of the user credential that has permission to access the root share D$ of the Amazon FSx file system. The user account must belong to the Amazon FSx delegated admin user group.',
        ),
      ),
    ]),
  ),
  Password: v.optional(
    v.intersect([
      DomainUserPasswordSchema,
      v.pipe(v.any(), v.description('The password of the user credential.')),
    ]),
  ),
  AuditDestinationARN: v.optional(
    v.intersect([
      AuditDestinationARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the storage used for the audit logs.'),
      ),
    ]),
  ),
  CacheAttributes: v.optional(CacheAttributesSchema),
})

export type UpdateFileSystemAssociationInput = v.InferOutput<
  typeof UpdateFileSystemAssociationInputSchema
>

export const UpdateGatewayInformationOutputSchema = v.pipe(
  v.partial(
    v.object({
      GatewayARN: GatewayARNSchema,
      GatewayName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name you configured for your gateway.')),
      ]),
    }),
  ),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
  ),
  v.metadata({
    examples: [
      {
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        GatewayName: '',
      },
    ],
  }),
)

export type UpdateGatewayInformationOutput = v.InferOutput<
  typeof UpdateGatewayInformationOutputSchema
>

export const UpdateGatewayInformationInputSchema = v.object({
  GatewayARN: GatewayARNSchema,
  GatewayName: v.optional(GatewayNameSchema),
  GatewayTimezone: v.optional(
    v.intersect([
      GatewayTimezoneSchema,
      v.pipe(v.any(), v.description('A value that indicates the time zone of the gateway.')),
    ]),
  ),
  CloudWatchLogGroupARN: v.optional(
    v.intersect([
      CloudWatchLogGroupARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that you want to use to monitor and log events in the gateway.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html">What is Amazon CloudWatch Logs?</a> </p>',
        ),
      ),
    ]),
  ),
  GatewayCapacity: v.optional(
    v.intersect([
      GatewayCapacitySchema,
      v.pipe(v.any(), v.description("Specifies the size of the gateway's metadata cache.")),
    ]),
  ),
})

export type UpdateGatewayInformationInput = v.InferOutput<
  typeof UpdateGatewayInformationInputSchema
>

export const UpdateGatewaySoftwareNowOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
  ),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  }),
)

export type UpdateGatewaySoftwareNowOutput = v.InferOutput<
  typeof UpdateGatewaySoftwareNowOutputSchema
>

export const UpdateGatewaySoftwareNowInputSchema = v.pipe(
  v.object({ GatewayARN: GatewayARNSchema }),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway to update.',
  ),
)

export type UpdateGatewaySoftwareNowInput = v.InferOutput<
  typeof UpdateGatewaySoftwareNowInputSchema
>

export const UpdateMaintenanceStartTimeOutputSchema = v.pipe(
  v.partial(v.object({ GatewayARN: GatewayARNSchema })),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose maintenance start time is updated.',
  ),
  v.metadata({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  }),
)

export type UpdateMaintenanceStartTimeOutput = v.InferOutput<
  typeof UpdateMaintenanceStartTimeOutputSchema
>

export const UpdateMaintenanceStartTimeInputSchema = v.pipe(
  v.object({
    GatewayARN: GatewayARNSchema,
    HourOfDay: v.intersect([
      HourOfDaySchema,
      v.pipe(
        v.any(),
        v.description(
          'The hour component of the maintenance start time represented as <i>hh</i>, where <i>hh</i> is the hour (00 to 23). The hour of the day is in the time zone of the gateway.',
        ),
      ),
    ]),
    MinuteOfHour: v.intersect([
      MinuteOfHourSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minute component of the maintenance start time represented as <i>mm</i>, where <i>mm</i> is the minute (00 to 59). The minute of the hour is in the time zone of the gateway.',
        ),
      ),
    ]),
    DayOfWeek: v.optional(
      v.intersect([
        DayOfWeekSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day of the week component of the maintenance start time week represented as an ordinal number from 0 to 6, where 0 represents Sunday and 6 Saturday.',
          ),
        ),
      ]),
    ),
    DayOfMonth: v.optional(
      v.intersect([
        DayOfMonthSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day of the month component of the maintenance start time represented as an ordinal number from 1 to 28, where 1 represents the first day of the month and 28 represents the last day of the month.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfMonth</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfWeek</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$HourOfDay</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$MinuteOfHour</a> </p> </li> </ul>',
  ),
)

export type UpdateMaintenanceStartTimeInput = v.InferOutput<
  typeof UpdateMaintenanceStartTimeInputSchema
>

export const UpdateNFSFileShareOutputSchema = v.pipe(
  v.partial(
    v.object({
      FileShareARN: v.intersect([
        FileShareARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the updated file share.')),
      ]),
    }),
  ),
  v.description('UpdateNFSFileShareOutput'),
)

export type UpdateNFSFileShareOutput = v.InferOutput<typeof UpdateNFSFileShareOutputSchema>

export const UpdateNFSFileShareInputSchema = v.pipe(
  v.object({
    FileShareARN: v.intersect([
      FileShareARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the file share to be updated.'),
      ),
    ]),
    KMSEncrypted: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    KMSKey: v.optional(
      v.intersect([
        KMSKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          ),
        ),
      ]),
    ),
    NFSFileShareDefaults: v.optional(
      v.intersect([
        NFSFileShareDefaultsSchema,
        v.pipe(v.any(), v.description('The default values for the file share. Optional.')),
      ]),
    ),
    DefaultStorageClass: v.optional(
      v.intersect([
        StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          ),
        ),
      ]),
    ),
    ObjectACL: v.optional(
      v.intersect([
        ObjectACLSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
          ),
        ),
      ]),
    ),
    ClientList: v.optional(
      v.intersect([
        FileShareClientListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
          ),
        ),
      ]),
    ),
    Squash: v.optional(
      v.intersect([
        SquashSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The user mapped to anonymous user.</p> <p>Valid values are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ReadOnly: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    GuessMIMETypeEnabled: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    RequesterPays: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    FileShareName: v.optional(
      v.intersect([
        FileShareNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          ),
        ),
      ]),
    ),
    CacheAttributes: v.optional(
      v.intersect([
        CacheAttributesSchema,
        v.pipe(v.any(), v.description('Specifies refresh cache information for the file share.')),
      ]),
    ),
    NotificationPolicy: v.optional(
      v.intersect([
        NotificationPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          ),
        ),
      ]),
    ),
    AuditDestinationARN: v.optional(
      v.intersect([
        AuditDestinationARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
        ),
      ]),
    ),
  }),
  v.description('UpdateNFSFileShareInput'),
)

export type UpdateNFSFileShareInput = v.InferOutput<typeof UpdateNFSFileShareInputSchema>

export const UpdateSMBFileShareOutputSchema = v.pipe(
  v.partial(
    v.object({
      FileShareARN: v.intersect([
        FileShareARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the updated SMB file share.'),
        ),
      ]),
    }),
  ),
  v.description('UpdateSMBFileShareOutput'),
)

export type UpdateSMBFileShareOutput = v.InferOutput<typeof UpdateSMBFileShareOutputSchema>

export const UpdateSMBFileShareInputSchema = v.pipe(
  v.object({
    FileShareARN: v.intersect([
      FileShareARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the SMB file share that you want to update.',
        ),
      ),
    ]),
    KMSEncrypted: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    KMSKey: v.optional(
      v.intersect([
        KMSKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          ),
        ),
      ]),
    ),
    DefaultStorageClass: v.optional(
      v.intersect([
        StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          ),
        ),
      ]),
    ),
    ObjectACL: v.optional(
      v.intersect([
        ObjectACLSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
          ),
        ),
      ]),
    ),
    ReadOnly: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    GuessMIMETypeEnabled: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    RequesterPays: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    SMBACLEnabled: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set this value to <code>true</code> to enable access control list (ACL) on the SMB file share. Set it to <code>false</code> to map file and directory permissions to the POSIX permissions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    AccessBasedEnumeration: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            'The files and folders on this share will only be visible to users with read access.',
          ),
        ),
      ]),
    ),
    AdminUserList: v.optional(
      v.intersect([
        UserListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of users or groups in the Active Directory that have administrator rights to the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          ),
        ),
      ]),
    ),
    ValidUserList: v.optional(
      v.intersect([
        UserListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of users or groups in the Active Directory that are allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          ),
        ),
      ]),
    ),
    InvalidUserList: v.optional(
      v.intersect([
        UserListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          ),
        ),
      ]),
    ),
    AuditDestinationARN: v.optional(
      v.intersect([
        AuditDestinationARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
        ),
      ]),
    ),
    CaseSensitivity: v.optional(
      v.intersect([
        CaseSensitivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
          ),
        ),
      ]),
    ),
    FileShareName: v.optional(
      v.intersect([
        FileShareNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          ),
        ),
      ]),
    ),
    CacheAttributes: v.optional(
      v.intersect([
        CacheAttributesSchema,
        v.pipe(v.any(), v.description('Specifies refresh cache information for the file share.')),
      ]),
    ),
    NotificationPolicy: v.optional(
      v.intersect([
        NotificationPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          ),
        ),
      ]),
    ),
    OplocksEnabled: v.optional(
      v.intersect([
        Boolean2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('UpdateSMBFileShareInput'),
)

export type UpdateSMBFileShareInput = v.InferOutput<typeof UpdateSMBFileShareInputSchema>

export const UpdateSMBFileShareVisibilityOutputSchema = v.partial(
  v.object({ GatewayARN: GatewayARNSchema }),
)

export type UpdateSMBFileShareVisibilityOutput = v.InferOutput<
  typeof UpdateSMBFileShareVisibilityOutputSchema
>

export const UpdateSMBFileShareVisibilityInputSchema = v.object({
  GatewayARN: GatewayARNSchema,
  FileSharesVisible: v.intersect([
    Boolean2Schema,
    v.pipe(v.any(), v.description('The shares on this gateway appear when listing shares.')),
  ]),
})

export type UpdateSMBFileShareVisibilityInput = v.InferOutput<
  typeof UpdateSMBFileShareVisibilityInputSchema
>

export const UpdateSMBLocalGroupsOutputSchema = v.partial(
  v.object({ GatewayARN: GatewayARNSchema }),
)

export type UpdateSMBLocalGroupsOutput = v.InferOutput<typeof UpdateSMBLocalGroupsOutputSchema>

export const UpdateSMBLocalGroupsInputSchema = v.object({
  GatewayARN: GatewayARNSchema,
  SMBLocalGroups: v.intersect([
    SMBLocalGroupsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of Active Directory users and groups that you want to grant special permissions for SMB file shares on the gateway.',
      ),
    ),
  ]),
})

export type UpdateSMBLocalGroupsInput = v.InferOutput<typeof UpdateSMBLocalGroupsInputSchema>

export const UpdateSMBSecurityStrategyOutputSchema = v.partial(
  v.object({ GatewayARN: GatewayARNSchema }),
)

export type UpdateSMBSecurityStrategyOutput = v.InferOutput<
  typeof UpdateSMBSecurityStrategyOutputSchema
>

export const UpdateSMBSecurityStrategyInputSchema = v.object({
  GatewayARN: GatewayARNSchema,
  SMBSecurityStrategy: v.intersect([
    SMBSecurityStrategySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the type of security strategy.</p> <p>ClientSpecified: if you use this option, requests are established based on what is negotiated by the client. This option is recommended when you want to maximize compatibility across different clients in your environment. Supported only in S3 File Gateway.</p> <p>MandatorySigning: if you use this option, file gateway only allows connections from SMBv2 or SMBv3 clients that have signing enabled. This option works with SMB clients on Microsoft Windows Vista, Windows Server 2008 or newer.</p> <p>MandatoryEncryption: if you use this option, file gateway only allows connections from SMBv3 clients that have encryption enabled. This option is highly recommended for environments that handle sensitive data. This option works with SMB clients on Microsoft Windows 8, Windows Server 2012 or newer.</p>',
      ),
    ),
  ]),
})

export type UpdateSMBSecurityStrategyInput = v.InferOutput<
  typeof UpdateSMBSecurityStrategyInputSchema
>

export const UpdateSnapshotScheduleOutputSchema = v.pipe(
  v.partial(
    v.object({
      VolumeARN: v.intersect([
        VolumeARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A JSON object containing the Amazon Resource Name (ARN) of the updated storage volume.',
  ),
  v.metadata({
    examples: [
      {
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  }),
)

export type UpdateSnapshotScheduleOutput = v.InferOutput<typeof UpdateSnapshotScheduleOutputSchema>

export const UpdateSnapshotScheduleInputSchema = v.pipe(
  v.object({
    VolumeARN: v.intersect([
      VolumeARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
        ),
      ),
    ]),
    StartAt: v.intersect([
      HourOfDaySchema,
      v.pipe(
        v.any(),
        v.description(
          'The hour of the day at which the snapshot schedule begins represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
        ),
      ),
    ]),
    RecurrenceInHours: v.intersect([
      RecurrenceInHoursSchema,
      v.pipe(
        v.any(),
        v.description('Frequency of snapshots. Specify the number of hours between snapshots.'),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional description of the snapshot that overwrites the existing description.',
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
            "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateSnapshotScheduleInput$Description</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$RecurrenceInHours</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$StartAt</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$VolumeARN</a> </p> </li> </ul>',
  ),
)

export type UpdateSnapshotScheduleInput = v.InferOutput<typeof UpdateSnapshotScheduleInputSchema>

export const UpdateVTLDeviceTypeOutputSchema = v.pipe(
  v.partial(
    v.object({
      VTLDeviceARN: v.intersect([
        VTLDeviceARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the medium changer you have selected.'),
        ),
      ]),
    }),
  ),
  v.description('UpdateVTLDeviceTypeOutput'),
  v.metadata({
    examples: [
      {
        VTLDeviceARN:
          'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/device/AMZN_SGW-1FAD4876_MEDIACHANGER_00001',
      },
    ],
  }),
)

export type UpdateVTLDeviceTypeOutput = v.InferOutput<typeof UpdateVTLDeviceTypeOutputSchema>

export const DeviceTypeSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50))

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const UpdateVTLDeviceTypeInputSchema = v.object({
  VTLDeviceARN: v.intersect([
    VTLDeviceARNSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the medium changer you want to select.'),
    ),
  ]),
  DeviceType: v.intersect([
    DeviceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The type of medium changer you want to select.</p> <p>Valid Values: <code>STK-L700</code> | <code>AWS-Gateway-VTL</code> | <code>IBM-03584L32-0402</code> </p>',
      ),
    ),
  ]),
})

export type UpdateVTLDeviceTypeInput = v.InferOutput<typeof UpdateVTLDeviceTypeInputSchema>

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

export const postXAmzTargetStorageGateway20130630ActivateGatewayHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ActivateGateway'),
  }),
  json: ActivateGatewayInputSchema,
  response: ActivateGatewayOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AddCacheHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.AddCache'),
  }),
  json: AddCacheInputSchema,
  response: AddCacheOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AddTagsToResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.AddTagsToResource'),
  }),
  json: AddTagsToResourceInputSchema,
  response: AddTagsToResourceOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AddUploadBufferHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.AddUploadBuffer'),
  }),
  json: AddUploadBufferInputSchema,
  response: AddUploadBufferOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AddWorkingStorageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.AddWorkingStorage'),
  }),
  json: AddWorkingStorageInputSchema,
  response: AddWorkingStorageOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AssignTapePoolHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.AssignTapePool'),
  }),
  json: AssignTapePoolInputSchema,
  response: AssignTapePoolOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AssociateFileSystemHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.AssociateFileSystem'),
  }),
  json: AssociateFileSystemInputSchema,
  response: AssociateFileSystemOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AttachVolumeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.AttachVolume'),
  }),
  json: AttachVolumeInputSchema,
  response: AttachVolumeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CancelArchivalHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.CancelArchival'),
  }),
  json: CancelArchivalInputSchema,
  response: CancelArchivalOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CancelRetrievalHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.CancelRetrieval'),
  }),
  json: CancelRetrievalInputSchema,
  response: CancelRetrievalOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateCachediSCSIVolumeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.CreateCachediSCSIVolume'),
  }),
  json: CreateCachediSCSIVolumeInputSchema,
  response: CreateCachediSCSIVolumeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateNFSFileShareHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.CreateNFSFileShare'),
  }),
  json: CreateNFSFileShareInputSchema,
  response: CreateNFSFileShareOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateSMBFileShareHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.CreateSMBFileShare'),
  }),
  json: CreateSMBFileShareInputSchema,
  response: CreateSMBFileShareOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.CreateSnapshot'),
  }),
  json: CreateSnapshotInputSchema,
  response: CreateSnapshotOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint'),
    }),
    json: CreateSnapshotFromVolumeRecoveryPointInputSchema,
    response: CreateSnapshotFromVolumeRecoveryPointOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630CreateStorediSCSIVolumeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.CreateStorediSCSIVolume'),
  }),
  json: CreateStorediSCSIVolumeInputSchema,
  response: CreateStorediSCSIVolumeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateTapePoolHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.CreateTapePool'),
  }),
  json: CreateTapePoolInputSchema,
  response: CreateTapePoolOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateTapeWithBarcodeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.CreateTapeWithBarcode'),
  }),
  json: CreateTapeWithBarcodeInputSchema,
  response: CreateTapeWithBarcodeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateTapesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.CreateTapes'),
  }),
  json: CreateTapesInputSchema,
  response: CreateTapesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy'),
    }),
    json: DeleteAutomaticTapeCreationPolicyInputSchema,
    response: DeleteAutomaticTapeCreationPolicyOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630DeleteBandwidthRateLimitHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DeleteBandwidthRateLimit'),
  }),
  json: DeleteBandwidthRateLimitInputSchema,
  response: DeleteBandwidthRateLimitOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteChapCredentialsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DeleteChapCredentials'),
  }),
  json: DeleteChapCredentialsInputSchema,
  response: DeleteChapCredentialsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteFileShareHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DeleteFileShare'),
  }),
  json: DeleteFileShareInputSchema,
  response: DeleteFileShareOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteGatewayHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DeleteGateway'),
  }),
  json: DeleteGatewayInputSchema,
  response: DeleteGatewayOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteSnapshotScheduleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DeleteSnapshotSchedule'),
  }),
  json: DeleteSnapshotScheduleInputSchema,
  response: DeleteSnapshotScheduleOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteTapeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DeleteTape'),
  }),
  json: DeleteTapeInputSchema,
  response: DeleteTapeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteTapeArchiveHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DeleteTapeArchive'),
  }),
  json: DeleteTapeArchiveInputSchema,
  response: DeleteTapeArchiveOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteTapePoolHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DeleteTapePool'),
  }),
  json: DeleteTapePoolInputSchema,
  response: DeleteTapePoolOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteVolumeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DeleteVolume'),
  }),
  json: DeleteVolumeInputSchema,
  response: DeleteVolumeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.DescribeAvailabilityMonitorTest'),
    }),
    json: DescribeAvailabilityMonitorTestInputSchema,
    response: DescribeAvailabilityMonitorTestOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeBandwidthRateLimit'),
  }),
  json: DescribeBandwidthRateLimitInputSchema,
  response: DescribeBandwidthRateLimitOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.DescribeBandwidthRateLimitSchedule'),
    }),
    json: DescribeBandwidthRateLimitScheduleInputSchema,
    response: DescribeBandwidthRateLimitScheduleOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630DescribeCacheHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeCache'),
  }),
  json: DescribeCacheInputSchema,
  response: DescribeCacheOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeCachediSCSIVolumes'),
  }),
  json: DescribeCachediSCSIVolumesInputSchema,
  response: DescribeCachediSCSIVolumesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeChapCredentialsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeChapCredentials'),
  }),
  json: DescribeChapCredentialsInputSchema,
  response: DescribeChapCredentialsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeFileSystemAssociationsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.DescribeFileSystemAssociations'),
    }),
    json: DescribeFileSystemAssociationsInputSchema,
    response: DescribeFileSystemAssociationsOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630DescribeGatewayInformationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeGatewayInformation'),
  }),
  json: DescribeGatewayInformationInputSchema,
  response: DescribeGatewayInformationOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.DescribeMaintenanceStartTime'),
    }),
    json: DescribeMaintenanceStartTimeInputSchema,
    response: DescribeMaintenanceStartTimeOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630DescribeNFSFileSharesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeNFSFileShares'),
  }),
  json: DescribeNFSFileSharesInputSchema,
  response: DescribeNFSFileSharesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeSMBFileSharesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeSMBFileShares'),
  }),
  json: DescribeSMBFileSharesInputSchema,
  response: DescribeSMBFileSharesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeSMBSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeSMBSettings'),
  }),
  json: DescribeSMBSettingsInputSchema,
  response: DescribeSMBSettingsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeSnapshotScheduleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeSnapshotSchedule'),
  }),
  json: DescribeSnapshotScheduleInputSchema,
  response: DescribeSnapshotScheduleOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeStorediSCSIVolumes'),
  }),
  json: DescribeStorediSCSIVolumesInputSchema,
  response: DescribeStorediSCSIVolumesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeTapeArchivesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeTapeArchives'),
  }),
  json: DescribeTapeArchivesInputSchema,
  response: DescribeTapeArchivesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeTapeRecoveryPoints'),
  }),
  json: DescribeTapeRecoveryPointsInputSchema,
  response: DescribeTapeRecoveryPointsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeTapesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeTapes'),
  }),
  json: DescribeTapesInputSchema,
  response: DescribeTapesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeUploadBufferHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeUploadBuffer'),
  }),
  json: DescribeUploadBufferInputSchema,
  response: DescribeUploadBufferOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeVTLDevicesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeVTLDevices'),
  }),
  json: DescribeVTLDevicesInputSchema,
  response: DescribeVTLDevicesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeWorkingStorageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DescribeWorkingStorage'),
  }),
  json: DescribeWorkingStorageInputSchema,
  response: DescribeWorkingStorageOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DetachVolumeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DetachVolume'),
  }),
  json: DetachVolumeInputSchema,
  response: DetachVolumeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DisableGatewayHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DisableGateway'),
  }),
  json: DisableGatewayInputSchema,
  response: DisableGatewayOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DisassociateFileSystemHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.DisassociateFileSystem'),
  }),
  json: DisassociateFileSystemInputSchema,
  response: DisassociateFileSystemOutputSchema,
})

export const postXAmzTargetStorageGateway20130630JoinDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.JoinDomain'),
  }),
  json: JoinDomainInputSchema,
  response: JoinDomainOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.ListAutomaticTapeCreationPolicies'),
    }),
    json: ListAutomaticTapeCreationPoliciesInputSchema,
    response: ListAutomaticTapeCreationPoliciesOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630ListFileSharesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ListFileShares'),
  }),
  json: ListFileSharesInputSchema,
  response: ListFileSharesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListFileSystemAssociationsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ListFileSystemAssociations'),
  }),
  json: ListFileSystemAssociationsInputSchema,
  response: ListFileSystemAssociationsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListGatewaysHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ListGateways'),
  }),
  json: ListGatewaysInputSchema,
  response: ListGatewaysOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListLocalDisksHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ListLocalDisks'),
  }),
  json: ListLocalDisksInputSchema,
  response: ListLocalDisksOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListTapePoolsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ListTapePools'),
  }),
  json: ListTapePoolsInputSchema,
  response: ListTapePoolsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListTapesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ListTapes'),
  }),
  json: ListTapesInputSchema,
  response: ListTapesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListVolumeInitiatorsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ListVolumeInitiators'),
  }),
  json: ListVolumeInitiatorsInputSchema,
  response: ListVolumeInitiatorsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListVolumeRecoveryPointsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ListVolumeRecoveryPoints'),
  }),
  json: ListVolumeRecoveryPointsInputSchema,
  response: ListVolumeRecoveryPointsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListVolumesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ListVolumes'),
  }),
  json: ListVolumesInputSchema,
  response: ListVolumesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630NotifyWhenUploadedHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.NotifyWhenUploaded'),
  }),
  json: NotifyWhenUploadedInputSchema,
  response: NotifyWhenUploadedOutputSchema,
})

export const postXAmzTargetStorageGateway20130630RefreshCacheHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.RefreshCache'),
  }),
  json: RefreshCacheInputSchema,
  response: RefreshCacheOutputSchema,
})

export const postXAmzTargetStorageGateway20130630RemoveTagsFromResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.RemoveTagsFromResource'),
  }),
  json: RemoveTagsFromResourceInputSchema,
  response: RemoveTagsFromResourceOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ResetCacheHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ResetCache'),
  }),
  json: ResetCacheInputSchema,
  response: ResetCacheOutputSchema,
})

export const postXAmzTargetStorageGateway20130630RetrieveTapeArchiveHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.RetrieveTapeArchive'),
  }),
  json: RetrieveTapeArchiveInputSchema,
  response: RetrieveTapeArchiveOutputSchema,
})

export const postXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.RetrieveTapeRecoveryPoint'),
  }),
  json: RetrieveTapeRecoveryPointInputSchema,
  response: RetrieveTapeRecoveryPointOutputSchema,
})

export const postXAmzTargetStorageGateway20130630SetLocalConsolePasswordHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.SetLocalConsolePassword'),
  }),
  json: SetLocalConsolePasswordInputSchema,
  response: SetLocalConsolePasswordOutputSchema,
})

export const postXAmzTargetStorageGateway20130630SetSMBGuestPasswordHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.SetSMBGuestPassword'),
  }),
  json: SetSMBGuestPasswordInputSchema,
  response: SetSMBGuestPasswordOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ShutdownGatewayHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.ShutdownGateway'),
  }),
  json: ShutdownGatewayInputSchema,
  response: ShutdownGatewayOutputSchema,
})

export const postXAmzTargetStorageGateway20130630StartAvailabilityMonitorTestHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.StartAvailabilityMonitorTest'),
    }),
    json: StartAvailabilityMonitorTestInputSchema,
    response: StartAvailabilityMonitorTestOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630StartGatewayHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.StartGateway'),
  }),
  json: StartGatewayInputSchema,
  response: StartGatewayOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy'),
    }),
    json: UpdateAutomaticTapeCreationPolicyInputSchema,
    response: UpdateAutomaticTapeCreationPolicyOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateBandwidthRateLimit'),
  }),
  json: UpdateBandwidthRateLimitInputSchema,
  response: UpdateBandwidthRateLimitOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.UpdateBandwidthRateLimitSchedule'),
    }),
    json: UpdateBandwidthRateLimitScheduleInputSchema,
    response: UpdateBandwidthRateLimitScheduleOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630UpdateChapCredentialsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateChapCredentials'),
  }),
  json: UpdateChapCredentialsInputSchema,
  response: UpdateChapCredentialsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateFileSystemAssociationHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.UpdateFileSystemAssociation'),
    }),
    json: UpdateFileSystemAssociationInputSchema,
    response: UpdateFileSystemAssociationOutputSchema,
  },
)

export const postXAmzTargetStorageGateway20130630UpdateGatewayInformationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateGatewayInformation'),
  }),
  json: UpdateGatewayInformationInputSchema,
  response: UpdateGatewayInformationOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateGatewaySoftwareNow'),
  }),
  json: UpdateGatewaySoftwareNowInputSchema,
  response: UpdateGatewaySoftwareNowOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateMaintenanceStartTime'),
  }),
  json: UpdateMaintenanceStartTimeInputSchema,
  response: UpdateMaintenanceStartTimeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateNFSFileShareHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateNFSFileShare'),
  }),
  json: UpdateNFSFileShareInputSchema,
  response: UpdateNFSFileShareOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateSMBFileShareHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateSMBFileShare'),
  }),
  json: UpdateSMBFileShareInputSchema,
  response: UpdateSMBFileShareOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.UpdateSMBFileShareVisibility'),
    }),
    json: UpdateSMBFileShareVisibilityInputSchema,
    response: UpdateSMBFileShareVisibilityOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630UpdateSMBLocalGroupsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateSMBLocalGroups'),
  }),
  json: UpdateSMBLocalGroupsInputSchema,
  response: UpdateSMBLocalGroupsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateSMBSecurityStrategy'),
  }),
  json: UpdateSMBSecurityStrategyInputSchema,
  response: UpdateSMBSecurityStrategyOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateSnapshotScheduleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateSnapshotSchedule'),
  }),
  json: UpdateSnapshotScheduleInputSchema,
  response: UpdateSnapshotScheduleOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateVTLDeviceTypeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('StorageGateway_20130630.UpdateVTLDeviceType'),
  }),
  json: UpdateVTLDeviceTypeInputSchema,
  response: UpdateVTLDeviceTypeOutputSchema,
})
