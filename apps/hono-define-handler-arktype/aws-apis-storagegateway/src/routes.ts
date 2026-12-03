import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GatewayARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe(
    'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
  )

export type GatewayARN = typeof GatewayARNSchema.infer

export const ActivateGatewayOutputSchema = type({ 'GatewayARN?': GatewayARNSchema }).describe(
  '<p>Storage Gateway returns the Amazon Resource Name (ARN) of the activated gateway. It is a string made of information such as your account, gateway name, and Amazon Web Services Region. This ARN is used to reference the gateway in other API operations as well as resource-based authorization.</p> <note> <p>For gateways activated prior to September 02, 2015, the gateway ARN contains the gateway name rather than the gateway ID. Changing the name of the gateway has no effect on the gateway ARN.</p> </note>',
)

export type ActivateGatewayOutput = typeof ActivateGatewayOutputSchema.infer

export const ActivationKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ActivationKey = typeof ActivationKeySchema.infer

export const GatewayNameSchema = type('string')
  .and(/^[ -\.0-\[\]-~]*[!-\.0-\[\]-~][ -\.0-\[\]-~]*$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('The name you configured for your gateway.')

export type GatewayName = typeof GatewayNameSchema.infer

export const GatewayTimezoneSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type GatewayTimezone = typeof GatewayTimezoneSchema.infer

export const RegionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type RegionId = typeof RegionIdSchema.infer

export const GatewayTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type GatewayType = typeof GatewayTypeSchema.infer

export const TapeDriveTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type TapeDriveType = typeof TapeDriveTypeSchema.infer

export const MediumChangerTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type MediumChangerType = typeof MediumChangerTypeSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe("Tag key. The key can't start with aws:.")),
  Value: type(TagValueSchema).and(type('unknown').describe('Value of the tag key.')),
}).describe(
  'A key-value pair that helps you manage, filter, and search for your resource. Allowed characters: letters, white space, and numbers, representable in UTF-8, and the following characters: + - = . _ : /.',
)

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array()

export type Tags = typeof TagsSchema.infer

export const ActivateGatewayInputSchema = type({
  ActivationKey: type(ActivationKeySchema).and(
    type('unknown').describe(
      '<p>Your gateway activation key. You can obtain the activation key by sending an HTTP GET request with redirects enabled to the gateway IP address (port 80). The redirect URL returned in the response provides you the activation key for your gateway in the query string parameter <code>activationKey</code>. It may also include other activation-related parameters, however, these are merely defaults -- the arguments you pass to the <code>ActivateGateway</code> API call determine the actual configuration of your gateway.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/get-activation-key.html">Getting activation key</a> in the <i>Storage Gateway User Guide</i>.</p>',
    ),
  ),
  GatewayName: type(GatewayNameSchema).and(
    type('unknown').describe('The name you configured for your gateway.'),
  ),
  GatewayTimezone: type(GatewayTimezoneSchema).and(
    type('unknown').describe(
      'A value that indicates the time zone you want to set for the gateway. The time zone is of the format "GMT-hr:mm" or "GMT+hr:mm". For example, GMT-4:00 indicates the time is 4 hours behind GMT. GMT+2:00 indicates the time is 2 hours ahead of GMT. The time zone is used, for example, for scheduling snapshots and your gateway\'s maintenance schedule.',
    ),
  ),
  GatewayRegion: type(RegionIdSchema).and(
    type('unknown').describe(
      '<p>A value that indicates the Amazon Web Services Region where you want to store your data. The gateway Amazon Web Services Region specified must be the same Amazon Web Services Region as the Amazon Web Services Region in your <code>Host</code> header in the request. For more information about available Amazon Web Services Regions and endpoints for Storage Gateway, see <a href="https://docs.aws.amazon.com/general/latest/gr/sg.html"> Storage Gateway endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>Valid Values: See <a href="https://docs.aws.amazon.com/general/latest/gr/sg.html"> Storage Gateway endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>. </p>',
    ),
  ),
  'GatewayType?': type(GatewayTypeSchema).and(
    type('unknown').describe(
      '<p>A value that defines the type of gateway to activate. The type specified is critical to all later functions of the gateway and cannot be changed after activation. The default value is <code>CACHED</code>.</p> <p>Valid Values: <code>STORED</code> | <code>CACHED</code> | <code>VTL</code> | <code>VTL_SNOW</code> | <code>FILE_S3</code> | <code>FILE_FSX_SMB</code> </p>',
    ),
  ),
  'TapeDriveType?': type(TapeDriveTypeSchema).and(
    type('unknown').describe(
      '<p>The value that indicates the type of tape drive to use for tape gateway. This field is optional.</p> <p>Valid Values: <code>IBM-ULT3580-TD5</code> </p>',
    ),
  ),
  'MediumChangerType?': type(MediumChangerTypeSchema).and(
    type('unknown').describe(
      '<p>The value that indicates the type of medium changer to use for tape gateway. This field is optional.</p> <p>Valid Values: <code>STK-L700</code> | <code>AWS-Gateway-VTL</code> | <code>IBM-03584L32-0402</code> </p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that you can assign to the gateway. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers that can be represented in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256 characters.</p> </note>",
    ),
  ),
}).describe(
  '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>ActivateGatewayInput$ActivationKey</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayName</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayRegion</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayTimezone</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$MediumChangerType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$TapeDriveType</a> </p> </li> </ul>',
)

export type ActivateGatewayInput = typeof ActivateGatewayInputSchema.infer

export const InvalidGatewayRequestExceptionSchema = type('unknown')

export type InvalidGatewayRequestException = typeof InvalidGatewayRequestExceptionSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const AddCacheOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })

export type AddCacheOutput = typeof AddCacheOutputSchema.infer

export const DiskIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type DiskId = typeof DiskIdSchema.infer

export const DiskIdsSchema = type(DiskIdSchema).array()

export type DiskIds = typeof DiskIdsSchema.infer

export const AddCacheInputSchema = type({
  GatewayARN: GatewayARNSchema,
  DiskIds: type(DiskIdsSchema).and(
    type('unknown').describe(
      'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
    ),
  ),
})

export type AddCacheInput = typeof AddCacheInputSchema.infer

export const ResourceARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type ResourceARN = typeof ResourceARNSchema.infer

export const AddTagsToResourceOutputSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource you want to add tags to.',
    ),
  ),
}).describe('AddTagsToResourceOutput')

export type AddTagsToResourceOutput = typeof AddTagsToResourceOutputSchema.infer

export const AddTagsToResourceInputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource you want to add tags to.',
    ),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      "<p>The key-value pair that represents the tag you want to add to the resource. The value can be an empty string.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
    ),
  ),
}).describe('AddTagsToResourceInput')

export type AddTagsToResourceInput = typeof AddTagsToResourceInputSchema.infer

export const AddUploadBufferOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })

export type AddUploadBufferOutput = typeof AddUploadBufferOutputSchema.infer

export const AddUploadBufferInputSchema = type({
  GatewayARN: GatewayARNSchema,
  DiskIds: type(DiskIdsSchema).and(
    type('unknown').describe(
      'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
    ),
  ),
})

export type AddUploadBufferInput = typeof AddUploadBufferInputSchema.infer

export const AddWorkingStorageOutputSchema = type({ 'GatewayARN?': GatewayARNSchema }).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway for which working storage was configured.',
)

export type AddWorkingStorageOutput = typeof AddWorkingStorageOutputSchema.infer

export const AddWorkingStorageInputSchema = type({
  GatewayARN: GatewayARNSchema,
  DiskIds: type(DiskIdsSchema).and(
    type('unknown').describe(
      'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
    ),
  ),
}).describe(
  '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>AddWorkingStorageInput$DiskIds</a> </p> </li> </ul>',
)

export type AddWorkingStorageInput = typeof AddWorkingStorageInputSchema.infer

export const TapeARNSchema = type('string')
  .and(/^arn:(aws|aws-cn|aws-us-gov):storagegateway:[a-z\-0-9]+:[0-9]+:tape\/[0-9A-Z]{5,16}$/)
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type TapeARN = typeof TapeARNSchema.infer

export const AssignTapePoolOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Names (ARN) of the virtual tape that was added to the tape pool.',
    ),
  ),
})

export type AssignTapePoolOutput = typeof AssignTapePoolOutputSchema.infer

export const PoolIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type PoolId = typeof PoolIdSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const AssignTapePoolInputSchema = type({
  TapeARN: type(TapeARNSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Name (ARN) of the virtual tape that you want to add to the tape pool.',
    ),
  ),
  PoolId: type(PoolIdSchema).and(
    type('unknown').describe(
      'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
    ),
  ),
  'BypassGovernanceRetention?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Set permissions to bypass governance retention. If the lock type of the archived tape is <code>Governance</code>, the tape's archived age is not older than <code>RetentionLockInDays</code>, and the user does not already have <code>BypassGovernanceRetention</code>, setting this to TRUE enables the user to bypass the retention lock. This parameter is set to true by default for calls from the console.</p> <p>Valid values: <code>TRUE</code> | <code>FALSE</code> </p>",
    ),
  ),
})

export type AssignTapePoolInput = typeof AssignTapePoolInputSchema.infer

export const FileSystemAssociationARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type FileSystemAssociationARN = typeof FileSystemAssociationARNSchema.infer

export const AssociateFileSystemOutputSchema = type({
  'FileSystemAssociationARN?': type(FileSystemAssociationARNSchema).and(
    type('unknown').describe('The ARN of the newly created file system association.'),
  ),
})

export type AssociateFileSystemOutput = typeof AssociateFileSystemOutputSchema.infer

export const DomainUserNameSchema = type('string')
  .and(/^\w[\w\.\- ]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DomainUserName = typeof DomainUserNameSchema.infer

export const DomainUserPasswordSchema = type('string')
  .and(/^[ -~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DomainUserPassword = typeof DomainUserPasswordSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const FileSystemLocationARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type FileSystemLocationARN = typeof FileSystemLocationARNSchema.infer

export const AuditDestinationARNSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type AuditDestinationARN = typeof AuditDestinationARNSchema.infer

export const CacheStaleTimeoutInSecondsSchema = type('number.integer')

export type CacheStaleTimeoutInSeconds = typeof CacheStaleTimeoutInSecondsSchema.infer

export const CacheAttributesSchema = type({
  'CacheStaleTimeoutInSeconds?': type(CacheStaleTimeoutInSecondsSchema).and(
    type('unknown').describe(
      "<p>Refreshes a file share's cache by using Time To Live (TTL). TTL is the length of time since the last refresh after which access to the directory would cause the file gateway to first refresh that directory's contents from the Amazon S3 bucket or Amazon FSx file system. The TTL duration is in seconds.</p> <p>Valid Values:0, 300 to 2,592,000 seconds (5 minutes to 30 days)</p>",
    ),
  ),
}).describe('The refresh cache information for the file share or FSx file systems.')

export type CacheAttributes = typeof CacheAttributesSchema.infer

export const IPV4AddressSchema = type('string')
  .and(/^((25[0-5]|(2[0-4]|1[0-9]|[1-9]|)[0-9])(\.(?!$)|$)){4}/)
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type IPV4Address = typeof IPV4AddressSchema.infer

export const IpAddressListSchema = type(type(IPV4AddressSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type IpAddressList = typeof IpAddressListSchema.infer

export const EndpointNetworkConfigurationSchema = type({
  'IpAddresses?': type(IpAddressListSchema).and(
    type('unknown').describe(
      '<p>A list of gateway IP addresses on which the associated Amazon FSx file system is available.</p> <note> <p>If multiple file systems are associated with this gateway, this field is required.</p> </note>',
    ),
  ),
}).describe(
  'Specifies network configuration information for the gateway associated with the Amazon FSx file system.',
)

export type EndpointNetworkConfiguration = typeof EndpointNetworkConfigurationSchema.infer

export const AssociateFileSystemInputSchema = type({
  UserName: type(DomainUserNameSchema).and(
    type('unknown').describe(
      'The user name of the user credential that has permission to access the root share D$ of the Amazon FSx file system. The user account must belong to the Amazon FSx delegated admin user group.',
    ),
  ),
  Password: type(DomainUserPasswordSchema).and(
    type('unknown').describe('The password of the user credential.'),
  ),
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique string value that you supply that is used by the FSx File Gateway to ensure idempotent file system association creation.',
    ),
  ),
  GatewayARN: GatewayARNSchema,
  LocationARN: type(FileSystemLocationARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon FSx file system to associate with the FSx File Gateway.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of up to 50 tags that can be assigned to the file system association. Each tag is a key-value pair.',
    ),
  ),
  'AuditDestinationARN?': type(AuditDestinationARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the storage used for the audit logs.',
    ),
  ),
  'CacheAttributes?': CacheAttributesSchema,
  'EndpointNetworkConfiguration?': type(EndpointNetworkConfigurationSchema).and(
    type('unknown').describe(
      "<p>Specifies the network configuration information for the gateway associated with the Amazon FSx file system.</p> <note> <p>If multiple file systems are associated with this gateway, this parameter's <code>IpAddresses</code> field is required.</p> </note>",
    ),
  ),
})

export type AssociateFileSystemInput = typeof AssociateFileSystemInputSchema.infer

export const VolumeARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type VolumeARN = typeof VolumeARNSchema.infer

export const TargetARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'))

export type TargetARN = typeof TargetARNSchema.infer

export const AttachVolumeOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume that was attached to the gateway.',
    ),
  ),
  'TargetARN?': type(TargetARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name for the initiator that was used to connect to the target.',
    ),
  ),
}).describe('AttachVolumeOutput')

export type AttachVolumeOutput = typeof AttachVolumeOutputSchema.infer

export const TargetNameSchema = type('string')
  .and(/^[-\.;a-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type TargetName = typeof TargetNameSchema.infer

export const NetworkInterfaceIdSchema = type('string').and(
  /\A(25[0-5]|2[0-4]\d|[0-1]?\d?\d)(\.(25[0-5]|2[0-4]\d|[0-1]?\d?\d)){3}\z/,
)

export type NetworkInterfaceId = typeof NetworkInterfaceIdSchema.infer

export const AttachVolumeInputSchema = type({
  GatewayARN: type(GatewayARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the gateway that you want to attach the volume to.',
    ),
  ),
  'TargetName?': type(TargetNameSchema).and(
    type('unknown').describe(
      "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
    ),
  ),
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume to attach to the specified gateway.',
    ),
  ),
  NetworkInterfaceId: type(NetworkInterfaceIdSchema).and(
    type('unknown').describe(
      '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
    ),
  ),
  'DiskId?': type(DiskIdSchema).and(
    type('unknown').describe(
      'The unique device ID or other distinguishing data that identifies the local disk used to create the volume. This value is only required when you are attaching a stored volume.',
    ),
  ),
}).describe('AttachVolumeInput')

export type AttachVolumeInput = typeof AttachVolumeInputSchema.infer

export const CancelArchivalOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape for which archiving was canceled.',
    ),
  ),
}).describe('CancelArchivalOutput')

export type CancelArchivalOutput = typeof CancelArchivalOutputSchema.infer

export const CancelArchivalInputSchema = type({
  GatewayARN: GatewayARNSchema,
  TapeARN: type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape you want to cancel archiving for.',
    ),
  ),
}).describe('CancelArchivalInput')

export type CancelArchivalInput = typeof CancelArchivalInputSchema.infer

export const CancelRetrievalOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape for which retrieval was canceled.',
    ),
  ),
}).describe('CancelRetrievalOutput')

export type CancelRetrievalOutput = typeof CancelRetrievalOutputSchema.infer

export const CancelRetrievalInputSchema = type({
  GatewayARN: GatewayARNSchema,
  TapeARN: type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape you want to cancel retrieval for.',
    ),
  ),
}).describe('CancelRetrievalInput')

export type CancelRetrievalInput = typeof CancelRetrievalInputSchema.infer

export const CreateCachediSCSIVolumeOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the configured volume.'),
  ),
  'TargetARN?': type(TargetARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name that initiators can use to connect to the target.',
    ),
  ),
})

export type CreateCachediSCSIVolumeOutput = typeof CreateCachediSCSIVolumeOutputSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const SnapshotIdSchema = type('string').and(/\Asnap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})\z/)

export type SnapshotId = typeof SnapshotIdSchema.infer

export const Boolean2Schema = type('boolean')

export type Boolean2 = typeof Boolean2Schema.infer

export const KMSKeySchema = type('string')
  .and(
    /(^arn:(aws|aws-cn|aws-us-gov):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\/(\S+)$)|(^alias\/(\S+)$)/,
  )
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
  )

export type KMSKey = typeof KMSKeySchema.infer

export const CreateCachediSCSIVolumeInputSchema = type({
  GatewayARN: GatewayARNSchema,
  VolumeSizeInBytes: type(LongSchema).and(
    type('unknown').describe('The size of the volume in bytes.'),
  ),
  'SnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe(
      'The snapshot ID (e.g. "snap-1122aabb") of the snapshot to restore as the new cached volume. Specify this field if you want to create the iSCSI storage volume from a snapshot; otherwise, do not include this field. To list snapshots for your account use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.',
    ),
  ),
  TargetName: type(TargetNameSchema).and(
    type('unknown').describe(
      "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
    ),
  ),
  'SourceVolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe(
      "The ARN for an existing volume. Specifying this ARN makes the new volume into an exact copy of the specified existing volume's latest recovery point. The <code>VolumeSizeInBytes</code> value for this new volume must be equal to or larger than the size of the existing volume, in bytes.",
    ),
  ),
  NetworkInterfaceId: type(NetworkInterfaceIdSchema).and(
    type('unknown').describe(
      '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
    ),
  ),
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you use to retry a request. If you retry a request, use the same <code>ClientToken</code> you specified in the initial request.',
    ),
  ),
  'KMSEncrypted?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that you can assign to a cached volume. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers that you can represent in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256 characters.</p> </note>",
    ),
  ),
})

export type CreateCachediSCSIVolumeInput = typeof CreateCachediSCSIVolumeInputSchema.infer

export const FileShareARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe('The Amazon Resource Name (ARN) of the file share.')

export type FileShareARN = typeof FileShareARNSchema.infer

export const CreateNFSFileShareOutputSchema = type({
  'FileShareARN?': type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the newly created file share.'),
  ),
}).describe('CreateNFSFileShareOutput')

export type CreateNFSFileShareOutput = typeof CreateNFSFileShareOutputSchema.infer

export const PermissionModeSchema = type('string')
  .and(/^[0-7]{4}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))

export type PermissionMode = typeof PermissionModeSchema.infer

export const PermissionIdSchema = type('number.integer >= 0 & number.integer <= 4294967294')

export type PermissionId = typeof PermissionIdSchema.infer

export const NFSFileShareDefaultsSchema = type({
  'FileMode?': type(PermissionModeSchema).and(
    type('unknown').describe(
      'The Unix file mode in the form "nnnn". For example, <code>0666</code> represents the default file mode inside the file share. The default value is <code>0666</code>.',
    ),
  ),
  'DirectoryMode?': type(PermissionModeSchema).and(
    type('unknown').describe(
      'The Unix directory mode in the form "nnnn". For example, <code>0666</code> represents the default access mode for all directories inside the file share. The default value is <code>0777</code>.',
    ),
  ),
  'GroupId?': type(PermissionIdSchema).and(
    type('unknown').describe(
      'The default group ID for the file share (unless the files have another group ID specified). The default value is <code>nfsnobody</code>.',
    ),
  ),
  'OwnerId?': type(PermissionIdSchema).and(
    type('unknown').describe(
      'The default owner ID for files in the file share (unless the files have another owner ID specified). The default value is <code>nfsnobody</code>.',
    ),
  ),
}).describe(
  "Describes Network File System (NFS) file share default values. Files and folders stored as Amazon S3 objects in S3 buckets don't, by default, have Unix file permissions assigned to them. Upon discovery in an S3 bucket by Storage Gateway, the S3 objects that represent files and folders are assigned these default Unix permissions. This operation is only supported for S3 File Gateways.",
)

export type NFSFileShareDefaults = typeof NFSFileShareDefaultsSchema.infer

export const RoleSchema = type('string')
  .and(/^arn:(aws|aws-cn|aws-us-gov):iam::([0-9]+):role\/(\S+)$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    'The ARN of the IAM role that an S3 File Gateway assumes when it accesses the underlying storage.',
  )

export type Role = typeof RoleSchema.infer

export const LocationARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
  .narrow((data, ctx) => [...data].length <= 1400 || ctx.mustBe('at most 1400 characters'))
  .describe(
    '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
  )

export type LocationARN = typeof LocationARNSchema.infer

export const StorageClassSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('<p/>')

export type StorageClass = typeof StorageClassSchema.infer

export const ObjectACLSchema = type(
  "'private' | 'public-read' | 'public-read-write' | 'authenticated-read' | 'bucket-owner-read' | 'bucket-owner-full-control' | 'aws-exec-read'",
).describe(
  'A value that sets the access control list (ACL) permission for objects in the S3 bucket that an S3 File Gateway puts objects into. The default value is <code>private</code>.',
)

export type ObjectACL = typeof ObjectACLSchema.infer

export const IPV4AddressCIDRSchema = type('string').and(
  /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/([0-9]|[1-2][0-9]|3[0-2]))?$/,
)

export type IPV4AddressCIDR = typeof IPV4AddressCIDRSchema.infer

export const FileShareClientListSchema = type(type(IPV4AddressCIDRSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe(
    'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
  )

export type FileShareClientList = typeof FileShareClientListSchema.infer

export const SquashSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
  .describe(
    '<p>The user mapped to anonymous user. Valid options are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
  )

export type Squash = typeof SquashSchema.infer

export const FileShareNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FileShareName = typeof FileShareNameSchema.infer

export const NotificationPolicySchema = type('string')
  .and(/^\{[\w\s:\{\}\[\]"]*}$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type NotificationPolicy = typeof NotificationPolicySchema.infer

export const DNSHostNameSchema = type('string')
  .and(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DNSHostName = typeof DNSHostNameSchema.infer

export const CreateNFSFileShareInputSchema = type({
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique string value that you supply that is used by S3 File Gateway to ensure idempotent file share creation.',
    ),
  ),
  'NFSFileShareDefaults?': type(NFSFileShareDefaultsSchema).and(
    type('unknown').describe('File share default values. Optional.'),
  ),
  GatewayARN: type(GatewayARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the S3 File Gateway on which you want to create a file share.',
    ),
  ),
  'KMSEncrypted?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
    ),
  ),
  Role: type(RoleSchema).and(
    type('unknown').describe(
      'The ARN of the Identity and Access Management (IAM) role that an S3 File Gateway assumes when it accesses the underlying storage.',
    ),
  ),
  LocationARN: type(LocationARNSchema).and(
    type('unknown').describe(
      '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
    ),
  ),
  'DefaultStorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
    ),
  ),
  'ObjectACL?': type(ObjectACLSchema).and(
    type('unknown').describe(
      'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
    ),
  ),
  'ClientList?': type(FileShareClientListSchema).and(
    type('unknown').describe(
      'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
    ),
  ),
  'Squash?': type(SquashSchema).and(
    type('unknown').describe(
      '<p>A value that maps a user to anonymous user.</p> <p>Valid values are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
    ),
  ),
  'ReadOnly?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'GuessMIMETypeEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'RequesterPays?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that can be assigned to the NFS file share. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
    ),
  ),
  'FileShareName?': type(FileShareNameSchema).and(
    type('unknown').describe(
      '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
    ),
  ),
  'CacheAttributes?': type(CacheAttributesSchema).and(
    type('unknown').describe('Specifies refresh cache information for the file share.'),
  ),
  'NotificationPolicy?': type(NotificationPolicySchema).and(
    type('unknown').describe(
      '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
    ),
  ),
  'VPCEndpointDNSName?': type(DNSHostNameSchema).and(
    type('unknown').describe(
      '<p>Specifies the DNS name for the VPC endpoint that the NFS file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
    ),
  ),
  'BucketRegion?': type(RegionIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the Region of the S3 bucket where the NFS file share stores files.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
    ),
  ),
  'AuditDestinationARN?': type(AuditDestinationARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
  ),
}).describe('CreateNFSFileShareInput')

export type CreateNFSFileShareInput = typeof CreateNFSFileShareInputSchema.infer

export const CreateSMBFileShareOutputSchema = type({
  'FileShareARN?': type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the newly created file share.'),
  ),
}).describe('CreateSMBFileShareOutput')

export type CreateSMBFileShareOutput = typeof CreateSMBFileShareOutputSchema.infer

export const UserListUserSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type UserListUser = typeof UserListUserSchema.infer

export const UserListSchema = type(type(UserListUserSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type UserList = typeof UserListSchema.infer

export const AuthenticationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
  .describe(
    '<p>The authentication method of the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>',
  )

export type Authentication = typeof AuthenticationSchema.infer

export const CaseSensitivitySchema = type("'ClientSpecified' | 'CaseSensitive'")

export type CaseSensitivity = typeof CaseSensitivitySchema.infer

export const CreateSMBFileShareInputSchema = type({
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique string value that you supply that is used by S3 File Gateway to ensure idempotent file share creation.',
    ),
  ),
  GatewayARN: type(GatewayARNSchema).and(
    type('unknown').describe(
      'The ARN of the S3 File Gateway on which you want to create a file share.',
    ),
  ),
  'KMSEncrypted?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
    ),
  ),
  Role: type(RoleSchema).and(
    type('unknown').describe(
      'The ARN of the Identity and Access Management (IAM) role that an S3 File Gateway assumes when it accesses the underlying storage.',
    ),
  ),
  LocationARN: type(LocationARNSchema).and(
    type('unknown').describe(
      '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
    ),
  ),
  'DefaultStorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
    ),
  ),
  'ObjectACL?': type(ObjectACLSchema).and(
    type('unknown').describe(
      'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
    ),
  ),
  'ReadOnly?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'GuessMIMETypeEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'RequesterPays?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'SMBACLEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set this value to <code>true</code> to enable access control list (ACL) on the SMB file share. Set it to <code>false</code> to map file and directory permissions to the POSIX permissions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'AccessBasedEnumeration?': type(Boolean2Schema).and(
    type('unknown').describe(
      'The files and folders on this share will only be visible to users with read access.',
    ),
  ),
  'AdminUserList?': type(UserListSchema).and(
    type('unknown').describe(
      '<p>A list of users or groups in the Active Directory that will be granted administrator privileges on the file share. These users can do all file operations as the super-user. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>.</p> <important> <p>Use this option very carefully, because any user in this list can do anything they like on the file share, regardless of file permissions.</p> </important>',
    ),
  ),
  'ValidUserList?': type(UserListSchema).and(
    type('unknown').describe(
      'A list of users or groups in the Active Directory that are allowed to access the file <a href=""/> share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
    ),
  ),
  'InvalidUserList?': type(UserListSchema).and(
    type('unknown').describe(
      'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
    ),
  ),
  'AuditDestinationARN?': type(AuditDestinationARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
  ),
  'Authentication?': type(AuthenticationSchema).and(
    type('unknown').describe(
      '<p>The authentication method that users use to access the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>',
    ),
  ),
  'CaseSensitivity?': type(CaseSensitivitySchema).and(
    type('unknown').describe(
      'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that can be assigned to the NFS file share. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
    ),
  ),
  'FileShareName?': type(FileShareNameSchema).and(
    type('unknown').describe(
      '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
    ),
  ),
  'CacheAttributes?': type(CacheAttributesSchema).and(
    type('unknown').describe('Specifies refresh cache information for the file share.'),
  ),
  'NotificationPolicy?': type(NotificationPolicySchema).and(
    type('unknown').describe(
      '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
    ),
  ),
  'VPCEndpointDNSName?': type(DNSHostNameSchema).and(
    type('unknown').describe(
      '<p>Specifies the DNS name for the VPC endpoint that the SMB file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
    ),
  ),
  'BucketRegion?': type(RegionIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the Region of the S3 bucket where the SMB file share stores files.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
    ),
  ),
  'OplocksEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
}).describe('CreateSMBFileShareInput')

export type CreateSMBFileShareInput = typeof CreateSMBFileShareInputSchema.infer

export const CreateSnapshotOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume of which the snapshot was taken.',
    ),
  ),
  'SnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe(
      'The snapshot ID that is used to refer to the snapshot in future operations such as describing snapshots (Amazon Elastic Compute Cloud API <code>DescribeSnapshots</code>) or creating a volume from a snapshot (<a>CreateStorediSCSIVolume</a>).',
    ),
  ),
}).describe('A JSON object containing the following fields:')

export type CreateSnapshotOutput = typeof CreateSnapshotOutputSchema.infer

export const SnapshotDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SnapshotDescription = typeof SnapshotDescriptionSchema.infer

export const CreateSnapshotInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
    ),
  ),
  SnapshotDescription: type(SnapshotDescriptionSchema).and(
    type('unknown').describe(
      'Textual description of the snapshot that appears in the Amazon EC2 console, Elastic Block Store snapshots panel in the <b>Description</b> field, and in the Storage Gateway snapshot <b>Details</b> pane, <b>Description</b> field.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
    ),
  ),
}).describe(
  '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateSnapshotInput$SnapshotDescription</a> </p> </li> <li> <p> <a>CreateSnapshotInput$VolumeARN</a> </p> </li> </ul>',
)

export type CreateSnapshotInput = typeof CreateSnapshotInputSchema.infer

export const ServiceUnavailableErrorSchema = type('unknown')

export type ServiceUnavailableError = typeof ServiceUnavailableErrorSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const CreateSnapshotFromVolumeRecoveryPointOutputSchema = type({
  'SnapshotId?': type(SnapshotIdSchema).and(type('unknown').describe('The ID of the snapshot.')),
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
    ),
  ),
  'VolumeRecoveryPointTime?': type(StringSchema).and(
    type('unknown').describe('The time the volume was created from the recovery point.'),
  ),
})

export type CreateSnapshotFromVolumeRecoveryPointOutput =
  typeof CreateSnapshotFromVolumeRecoveryPointOutputSchema.infer

export const CreateSnapshotFromVolumeRecoveryPointInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
    ),
  ),
  SnapshotDescription: type(SnapshotDescriptionSchema).and(
    type('unknown').describe(
      'Textual description of the snapshot that appears in the Amazon EC2 console, Elastic Block Store snapshots panel in the <b>Description</b> field, and in the Storage Gateway snapshot <b>Details</b> pane, <b>Description</b> field.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
    ),
  ),
})

export type CreateSnapshotFromVolumeRecoveryPointInput =
  typeof CreateSnapshotFromVolumeRecoveryPointInputSchema.infer

export const CreateStorediSCSIVolumeOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the configured volume.'),
  ),
  'VolumeSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size of the volume in bytes.'),
  ),
  'TargetARN?': type(TargetARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name that initiators can use to connect to the target.',
    ),
  ),
}).describe('A JSON object containing the following fields:')

export type CreateStorediSCSIVolumeOutput = typeof CreateStorediSCSIVolumeOutputSchema.infer

export const CreateStorediSCSIVolumeInputSchema = type({
  GatewayARN: GatewayARNSchema,
  DiskId: type(DiskIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the gateway local disk that is configured as a stored volume. Use <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/API_ListLocalDisks.html">ListLocalDisks</a> to list disk IDs for a gateway.',
    ),
  ),
  'SnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe(
      'The snapshot ID (e.g., "snap-1122aabb") of the snapshot to restore as the new stored volume. Specify this field if you want to create the iSCSI storage volume from a snapshot; otherwise, do not include this field. To list snapshots for your account use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.',
    ),
  ),
  PreserveExistingData: type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> if you want to preserve the data on the local disk. Otherwise, set to <code>false</code> to create an empty volume.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  TargetName: type(TargetNameSchema).and(
    type('unknown').describe(
      "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
    ),
  ),
  NetworkInterfaceId: type(NetworkInterfaceIdSchema).and(
    type('unknown').describe(
      '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
    ),
  ),
  'KMSEncrypted?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that can be assigned to a stored volume. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
    ),
  ),
}).describe(
  '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateStorediSCSIVolumeInput$DiskId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$NetworkInterfaceId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$PreserveExistingData</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$SnapshotId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$TargetName</a> </p> </li> </ul>',
)

export type CreateStorediSCSIVolumeInput = typeof CreateStorediSCSIVolumeInputSchema.infer

export const PoolARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type PoolARN = typeof PoolARNSchema.infer

export const CreateTapePoolOutputSchema = type({
  'PoolARN?': type(PoolARNSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Name (ARN) that represents the custom tape pool. Use the <a>ListTapePools</a> operation to return a list of tape pools for your account and Amazon Web Services Region.',
    ),
  ),
})

export type CreateTapePoolOutput = typeof CreateTapePoolOutputSchema.infer

export const PoolNameSchema = type('string')
  .and(/^[ -\.0-\[\]-~]*[!-\.0-\[\]-~][ -\.0-\[\]-~]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type PoolName = typeof PoolNameSchema.infer

export const TapeStorageClassSchema = type("'DEEP_ARCHIVE' | 'GLACIER'")

export type TapeStorageClass = typeof TapeStorageClassSchema.infer

export const RetentionLockTypeSchema = type("'COMPLIANCE' | 'GOVERNANCE' | 'NONE'")

export type RetentionLockType = typeof RetentionLockTypeSchema.infer

export const RetentionLockTimeInDaysSchema = type('number.integer >= 0 & number.integer <= 36500')

export type RetentionLockTimeInDays = typeof RetentionLockTimeInDaysSchema.infer

export const CreateTapePoolInputSchema = type({
  PoolName: type(PoolNameSchema).and(
    type('unknown').describe('The name of the new custom tape pool.'),
  ),
  StorageClass: type(TapeStorageClassSchema).and(
    type('unknown').describe(
      'The storage class that is associated with the new custom pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
    ),
  ),
  'RetentionLockType?': type(RetentionLockTypeSchema).and(
    type('unknown').describe(
      'Tape retention lock can be configured in two modes. When configured in governance mode, Amazon Web Services accounts with specific IAM permissions are authorized to remove the tape retention lock from archived virtual tapes. When configured in compliance mode, the tape retention lock cannot be removed by any user, including the root Amazon Web Services account.',
    ),
  ),
  'RetentionLockTimeInDays?': type(RetentionLockTimeInDaysSchema).and(
    type('unknown').describe(
      'Tape retention lock time is set in days. Tape retention lock can be enabled for up to 100 years (36,500 days).',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that can be assigned to tape pool. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
    ),
  ),
})

export type CreateTapePoolInput = typeof CreateTapePoolInputSchema.infer

export const CreateTapeWithBarcodeOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'A unique Amazon Resource Name (ARN) that represents the virtual tape that was created.',
    ),
  ),
}).describe('CreateTapeOutput')

export type CreateTapeWithBarcodeOutput = typeof CreateTapeWithBarcodeOutputSchema.infer

export const TapeSizeSchema = type('number.integer')

export type TapeSize = typeof TapeSizeSchema.infer

export const TapeBarcodeSchema = type('string')
  .and(/^[A-Z0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))

export type TapeBarcode = typeof TapeBarcodeSchema.infer

export const CreateTapeWithBarcodeInputSchema = type({
  GatewayARN: type(GatewayARNSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Name (ARN) that represents the gateway to associate the virtual tape with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
    ),
  ),
  TapeSizeInBytes: type(TapeSizeSchema).and(
    type('unknown').describe(
      '<p>The size, in bytes, of the virtual tape that you want to create.</p> <note> <p>The size must be aligned by gigabyte (1024*1024*1024 bytes).</p> </note>',
    ),
  ),
  TapeBarcode: type(TapeBarcodeSchema).and(
    type('unknown').describe(
      '<p>The barcode that you want to assign to the tape.</p> <note> <p>Barcodes cannot be reused. This includes barcodes used for tapes that have been deleted.</p> </note>',
    ),
  ),
  'KMSEncrypted?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
    ),
  ),
  'PoolId?': type(PoolIdSchema).and(
    type('unknown').describe(
      'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Deep Archive) that corresponds to the pool.',
    ),
  ),
  'Worm?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to <code>TRUE</code> if the tape you are creating is to be configured as a write-once-read-many (WORM) tape.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that can be assigned to a virtual tape that has a barcode. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
    ),
  ),
}).describe('CreateTapeWithBarcodeInput')

export type CreateTapeWithBarcodeInput = typeof CreateTapeWithBarcodeInputSchema.infer

export const TapeARNsSchema = type(TapeARNSchema)
  .array()
  .describe(
    "The Amazon Resource Name (ARN) of each of the tapes you want to list. If you don't specify a tape ARN, the response lists all tapes in both your VTL and VTS.",
  )

export type TapeARNs = typeof TapeARNsSchema.infer

export const CreateTapesOutputSchema = type({
  'TapeARNs?': type(TapeARNsSchema).and(
    type('unknown').describe(
      'A list of unique Amazon Resource Names (ARNs) that represents the virtual tapes that were created.',
    ),
  ),
}).describe('CreateTapeOutput')

export type CreateTapesOutput = typeof CreateTapesOutputSchema.infer

export const NumTapesToCreateSchema = type('number.integer >= 1 & number.integer <= 10')

export type NumTapesToCreate = typeof NumTapesToCreateSchema.infer

export const TapeBarcodePrefixSchema = type('string')
  .and(/^[A-Z]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))

export type TapeBarcodePrefix = typeof TapeBarcodePrefixSchema.infer

export const CreateTapesInputSchema = type({
  GatewayARN: type(GatewayARNSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Name (ARN) that represents the gateway to associate the virtual tapes with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
    ),
  ),
  TapeSizeInBytes: type(TapeSizeSchema).and(
    type('unknown').describe(
      '<p>The size, in bytes, of the virtual tapes that you want to create.</p> <note> <p>The size must be aligned by gigabyte (1024*1024*1024 bytes).</p> </note>',
    ),
  ),
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      '<p>A unique identifier that you use to retry a request. If you retry a request, use the same <code>ClientToken</code> you specified in the initial request.</p> <note> <p>Using the same <code>ClientToken</code> prevents creating the tape multiple times.</p> </note>',
    ),
  ),
  NumTapesToCreate: type(NumTapesToCreateSchema).and(
    type('unknown').describe('The number of virtual tapes that you want to create.'),
  ),
  TapeBarcodePrefix: type(TapeBarcodePrefixSchema).and(
    type('unknown').describe(
      '<p>A prefix that you append to the barcode of the virtual tape you are creating. This prefix makes the barcode unique.</p> <note> <p>The prefix must be 1-4 characters in length and must be one of the uppercase letters from A to Z.</p> </note>',
    ),
  ),
  'KMSEncrypted?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
    ),
  ),
  'PoolId?': type(PoolIdSchema).and(
    type('unknown').describe(
      'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
    ),
  ),
  'Worm?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to <code>TRUE</code> if the tape you are creating is to be configured as a write-once-read-many (WORM) tape.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that can be assigned to a virtual tape. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
    ),
  ),
}).describe('CreateTapesInput')

export type CreateTapesInput = typeof CreateTapesInputSchema.infer

export const DeleteAutomaticTapeCreationPolicyOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
})

export type DeleteAutomaticTapeCreationPolicyOutput =
  typeof DeleteAutomaticTapeCreationPolicyOutputSchema.infer

export const DeleteAutomaticTapeCreationPolicyInputSchema = type({ GatewayARN: GatewayARNSchema })

export type DeleteAutomaticTapeCreationPolicyInput =
  typeof DeleteAutomaticTapeCreationPolicyInputSchema.infer

export const DeleteBandwidthRateLimitOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose bandwidth rate information was deleted.',
)

export type DeleteBandwidthRateLimitOutput = typeof DeleteBandwidthRateLimitOutputSchema.infer

export const BandwidthTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type BandwidthType = typeof BandwidthTypeSchema.infer

export const DeleteBandwidthRateLimitInputSchema = type({
  GatewayARN: GatewayARNSchema,
  BandwidthType: type(BandwidthTypeSchema).and(
    type('unknown').describe(
      '<p>One of the BandwidthType values that indicates the gateway bandwidth rate limit to delete.</p> <p>Valid Values: <code>UPLOAD</code> | <code>DOWNLOAD</code> | <code>ALL</code> </p>',
    ),
  ),
}).describe(
  '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DeleteBandwidthRateLimitInput$BandwidthType</a> </p> </li> </ul>',
)

export type DeleteBandwidthRateLimitInput = typeof DeleteBandwidthRateLimitInputSchema.infer

export const IqnNameSchema = type('string')
  .and(/[0-9a-z:.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type IqnName = typeof IqnNameSchema.infer

export const DeleteChapCredentialsOutputSchema = type({
  'TargetARN?': type(TargetARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target.'),
  ),
  'InitiatorName?': type(IqnNameSchema).and(
    type('unknown').describe('The iSCSI initiator that connects to the target.'),
  ),
}).describe('A JSON object containing the following fields:')

export type DeleteChapCredentialsOutput = typeof DeleteChapCredentialsOutputSchema.infer

export const DeleteChapCredentialsInputSchema = type({
  TargetARN: type(TargetARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
    ),
  ),
  InitiatorName: type(IqnNameSchema).and(
    type('unknown').describe('The iSCSI initiator that connects to the target.'),
  ),
}).describe(
  '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>DeleteChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>DeleteChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
)

export type DeleteChapCredentialsInput = typeof DeleteChapCredentialsInputSchema.infer

export const DeleteFileShareOutputSchema = type({
  'FileShareARN?': type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deleted file share.'),
  ),
}).describe('DeleteFileShareOutput')

export type DeleteFileShareOutput = typeof DeleteFileShareOutputSchema.infer

export const DeleteFileShareInputSchema = type({
  FileShareARN: type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the file share to be deleted.'),
  ),
  'ForceDelete?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If this value is set to <code>true</code>, the operation deletes a file share immediately and aborts all data uploads to Amazon Web Services. Otherwise, the file share is not deleted until all data is uploaded to Amazon Web Services. This process aborts the data upload process, and the file share enters the <code>FORCE_DELETING</code> status.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
}).describe('DeleteFileShareInput')

export type DeleteFileShareInput = typeof DeleteFileShareInputSchema.infer

export const DeleteGatewayOutputSchema = type({ 'GatewayARN?': GatewayARNSchema }).describe(
  'A JSON object containing the ID of the deleted gateway.',
)

export type DeleteGatewayOutput = typeof DeleteGatewayOutputSchema.infer

export const DeleteGatewayInputSchema = type({ GatewayARN: GatewayARNSchema }).describe(
  'A JSON object containing the ID of the gateway to delete.',
)

export type DeleteGatewayInput = typeof DeleteGatewayInputSchema.infer

export const DeleteSnapshotScheduleOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe('The volume which snapshot schedule was deleted.'),
  ),
})

export type DeleteSnapshotScheduleOutput = typeof DeleteSnapshotScheduleOutputSchema.infer

export const DeleteSnapshotScheduleInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe('The volume which snapshot schedule to delete.'),
  ),
})

export type DeleteSnapshotScheduleInput = typeof DeleteSnapshotScheduleInputSchema.infer

export const DeleteTapeOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deleted virtual tape.'),
  ),
}).describe('DeleteTapeOutput')

export type DeleteTapeOutput = typeof DeleteTapeOutputSchema.infer

export const DeleteTapeInputSchema = type({
  GatewayARN: type(GatewayARNSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Name (ARN) of the gateway that the virtual tape to delete is associated with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
    ),
  ),
  TapeARN: type(TapeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the virtual tape to delete.'),
  ),
  'BypassGovernanceRetention?': type(BooleanSchema).and(
    type('unknown').describe(
      "Set to <code>TRUE</code> to delete an archived tape that belongs to a custom pool with tape retention lock. Only archived tapes with tape retention lock set to <code>governance</code> can be deleted. Archived tapes with tape retention lock set to <code>compliance</code> can't be deleted.",
    ),
  ),
}).describe('DeleteTapeInput')

export type DeleteTapeInput = typeof DeleteTapeInputSchema.infer

export const DeleteTapeArchiveOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape that was deleted from the virtual tape shelf (VTS).',
    ),
  ),
}).describe('DeleteTapeArchiveOutput')

export type DeleteTapeArchiveOutput = typeof DeleteTapeArchiveOutputSchema.infer

export const DeleteTapeArchiveInputSchema = type({
  TapeARN: type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape to delete from the virtual tape shelf (VTS).',
    ),
  ),
  'BypassGovernanceRetention?': type(BooleanSchema).and(
    type('unknown').describe(
      "Set to <code>TRUE</code> to delete an archived tape that belongs to a custom pool with tape retention lock. Only archived tapes with tape retention lock set to <code>governance</code> can be deleted. Archived tapes with tape retention lock set to <code>compliance</code> can't be deleted.",
    ),
  ),
}).describe('DeleteTapeArchiveInput')

export type DeleteTapeArchiveInput = typeof DeleteTapeArchiveInputSchema.infer

export const DeleteTapePoolOutputSchema = type({
  'PoolARN?': type(PoolARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the custom tape pool being deleted.',
    ),
  ),
})

export type DeleteTapePoolOutput = typeof DeleteTapePoolOutputSchema.infer

export const DeleteTapePoolInputSchema = type({
  PoolARN: type(PoolARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom tape pool to delete.'),
  ),
})

export type DeleteTapePoolInput = typeof DeleteTapePoolInputSchema.infer

export const DeleteVolumeOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the storage volume that was deleted. It is the same ARN you provided in the request.',
    ),
  ),
}).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the storage volume that was deleted.',
)

export type DeleteVolumeOutput = typeof DeleteVolumeOutputSchema.infer

export const DeleteVolumeInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
    ),
  ),
}).describe('A JSON object containing the <a>DeleteVolumeInput$VolumeARN</a> to delete.')

export type DeleteVolumeInput = typeof DeleteVolumeInputSchema.infer

export const AvailabilityMonitorTestStatusSchema = type("'COMPLETE' | 'FAILED' | 'PENDING'")

export type AvailabilityMonitorTestStatus = typeof AvailabilityMonitorTestStatusSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Time = typeof TimeSchema.infer

export const DescribeAvailabilityMonitorTestOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'Status?': type(AvailabilityMonitorTestStatusSchema).and(
    type('unknown').describe(
      "The status of the high availability monitoring test. If a test hasn't been performed, the value of this field is null.",
    ),
  ),
  'StartTime?': type(TimeSchema).and(
    type('unknown').describe(
      "The time the high availability monitoring test was started. If a test hasn't been performed, the value of this field is null.",
    ),
  ),
})

export type DescribeAvailabilityMonitorTestOutput =
  typeof DescribeAvailabilityMonitorTestOutputSchema.infer

export const DescribeAvailabilityMonitorTestInputSchema = type({ GatewayARN: GatewayARNSchema })

export type DescribeAvailabilityMonitorTestInput =
  typeof DescribeAvailabilityMonitorTestInputSchema.infer

export const BandwidthUploadRateLimitSchema = type('number.integer >= 51200')

export type BandwidthUploadRateLimit = typeof BandwidthUploadRateLimitSchema.infer

export const BandwidthDownloadRateLimitSchema = type('number.integer >= 102400')

export type BandwidthDownloadRateLimit = typeof BandwidthDownloadRateLimitSchema.infer

export const DescribeBandwidthRateLimitOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'AverageUploadRateLimitInBitsPerSec?': type(BandwidthUploadRateLimitSchema).and(
    type('unknown').describe(
      'The average upload bandwidth rate limit in bits per second. This field does not appear in the response if the upload rate limit is not set.',
    ),
  ),
  'AverageDownloadRateLimitInBitsPerSec?': type(BandwidthDownloadRateLimitSchema).and(
    type('unknown').describe(
      'The average download bandwidth rate limit in bits per second. This field does not appear in the response if the download rate limit is not set.',
    ),
  ),
}).describe('A JSON object containing the following fields:')

export type DescribeBandwidthRateLimitOutput = typeof DescribeBandwidthRateLimitOutputSchema.infer

export const DescribeBandwidthRateLimitInputSchema = type({
  GatewayARN: GatewayARNSchema,
}).describe('A JSON object containing the Amazon Resource Name (ARN) of the gateway.')

export type DescribeBandwidthRateLimitInput = typeof DescribeBandwidthRateLimitInputSchema.infer

export const HourOfDaySchema = type('number.integer >= 0 & number.integer <= 23')

export type HourOfDay = typeof HourOfDaySchema.infer

export const MinuteOfHourSchema = type('number.integer >= 0 & number.integer <= 59')

export type MinuteOfHour = typeof MinuteOfHourSchema.infer

export const DayOfWeekSchema = type('number.integer >= 0 & number.integer <= 6')

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const DaysOfWeekSchema = type(type(DayOfWeekSchema).array()).and(type('1 <= unknown[] <= 7'))

export type DaysOfWeek = typeof DaysOfWeekSchema.infer

export const BandwidthRateLimitIntervalSchema = type({
  StartHourOfDay: type(HourOfDaySchema).and(
    type('unknown').describe(' The hour of the day to start the bandwidth rate limit interval. '),
  ),
  StartMinuteOfHour: type(MinuteOfHourSchema).and(
    type('unknown').describe(
      ' The minute of the hour to start the bandwidth rate limit interval. The interval begins at the start of that minute. To begin an interval exactly at the start of the hour, use the value <code>0</code>. ',
    ),
  ),
  EndHourOfDay: type(HourOfDaySchema).and(
    type('unknown').describe(' The hour of the day to end the bandwidth rate limit interval. '),
  ),
  EndMinuteOfHour: type(MinuteOfHourSchema).and(
    type('unknown').describe(
      '<p> The minute of the hour to end the bandwidth rate limit interval. </p> <important> <p> The bandwidth rate limit interval ends at the end of the minute. To end an interval at the end of an hour, use the value <code>59</code>. </p> </important>',
    ),
  ),
  DaysOfWeek: type(DaysOfWeekSchema).and(
    type('unknown').describe(
      ' The days of the week component of the bandwidth rate limit interval, represented as ordinal numbers from 0 to 6, where 0 represents Sunday and 6 represents Saturday. ',
    ),
  ),
  'AverageUploadRateLimitInBitsPerSec?': type(BandwidthUploadRateLimitSchema).and(
    type('unknown').describe(
      ' The average upload rate limit component of the bandwidth rate limit interval, in bits per second. This field does not appear in the response if the upload rate limit is not set. ',
    ),
  ),
  'AverageDownloadRateLimitInBitsPerSec?': type(BandwidthDownloadRateLimitSchema).and(
    type('unknown').describe(
      ' The average download rate limit component of the bandwidth rate limit interval, in bits per second. This field does not appear in the response if the download rate limit is not set. ',
    ),
  ),
}).describe(
  ' Describes a bandwidth rate limit interval for a gateway. A bandwidth rate limit schedule consists of one or more bandwidth rate limit intervals. A bandwidth rate limit interval defines a period of time on one or more days of the week, during which bandwidth rate limits are specified for uploading, downloading, or both. ',
)

export type BandwidthRateLimitInterval = typeof BandwidthRateLimitIntervalSchema.infer

export const BandwidthRateLimitIntervalsSchema = type(
  type(BandwidthRateLimitIntervalSchema).array(),
).and(type('0 <= unknown[] <= 20'))

export type BandwidthRateLimitIntervals = typeof BandwidthRateLimitIntervalsSchema.infer

export const DescribeBandwidthRateLimitScheduleOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'BandwidthRateLimitIntervals?': type(BandwidthRateLimitIntervalsSchema).and(
    type('unknown').describe(
      ' An array that contains the bandwidth rate limit intervals for a tape or volume gateway. ',
    ),
  ),
})

export type DescribeBandwidthRateLimitScheduleOutput =
  typeof DescribeBandwidthRateLimitScheduleOutputSchema.infer

export const DescribeBandwidthRateLimitScheduleInputSchema = type({ GatewayARN: GatewayARNSchema })

export type DescribeBandwidthRateLimitScheduleInput =
  typeof DescribeBandwidthRateLimitScheduleInputSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const DescribeCacheOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'DiskIds?': type(DiskIdsSchema).and(
    type('unknown').describe(
      'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
    ),
  ),
  'CacheAllocatedInBytes?': type(LongSchema).and(
    type('unknown').describe('The amount of cache in bytes allocated to a gateway.'),
  ),
  'CacheUsedPercentage?': type(DoubleSchema).and(
    type('unknown').describe(
      "Percent use of the gateway's cache storage. This metric applies only to the gateway-cached volume setup. The sample is taken at the end of the reporting period.",
    ),
  ),
  'CacheDirtyPercentage?': type(DoubleSchema).and(
    type('unknown').describe(
      "The file share's contribution to the overall percentage of the gateway's cache that has not been persisted to Amazon Web Services. The sample is taken at the end of the reporting period.",
    ),
  ),
  'CacheHitPercentage?': type(DoubleSchema).and(
    type('unknown').describe(
      'Percent of application read operations from the file shares that are served from cache. The sample is taken at the end of the reporting period.',
    ),
  ),
  'CacheMissPercentage?': type(DoubleSchema).and(
    type('unknown').describe(
      'Percent of application read operations from the file shares that are not served from cache. The sample is taken at the end of the reporting period.',
    ),
  ),
})

export type DescribeCacheOutput = typeof DescribeCacheOutputSchema.infer

export const DescribeCacheInputSchema = type({ GatewayARN: GatewayARNSchema })

export type DescribeCacheInput = typeof DescribeCacheInputSchema.infer

export const VolumeIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type VolumeId = typeof VolumeIdSchema.infer

export const VolumeTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type VolumeType = typeof VolumeTypeSchema.infer

export const VolumeStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type VolumeStatus = typeof VolumeStatusSchema.infer

export const VolumeAttachmentStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type VolumeAttachmentStatus = typeof VolumeAttachmentStatusSchema.infer

export const DoubleObjectSchema = type('number')

export type DoubleObject = typeof DoubleObjectSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const PositiveIntObjectSchema = type('number.integer >= 1')

export type PositiveIntObject = typeof PositiveIntObjectSchema.infer

export const VolumeiSCSIAttributesSchema = type({
  'TargetARN?': type(TargetARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the volume target.'),
  ),
  'NetworkInterfaceId?': type(NetworkInterfaceIdSchema).and(
    type('unknown').describe('The network interface identifier.'),
  ),
  'NetworkInterfacePort?': type(IntegerSchema).and(
    type('unknown').describe('The port used to communicate with iSCSI targets.'),
  ),
  'LunNumber?': type(PositiveIntObjectSchema).and(
    type('unknown').describe('The logical disk number.'),
  ),
  'ChapEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether mutual CHAP is enabled for the iSCSI target.'),
  ),
}).describe('Lists iSCSI information about a volume.')

export type VolumeiSCSIAttributes = typeof VolumeiSCSIAttributesSchema.infer

export const CreatedDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedDate = typeof CreatedDateSchema.infer

export const VolumeUsedInBytesSchema = type('number.integer')

export type VolumeUsedInBytes = typeof VolumeUsedInBytesSchema.infer

export const CachediSCSIVolumeSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the storage volume.'),
  ),
  'VolumeId?': type(VolumeIdSchema).and(
    type('unknown').describe('The unique identifier of the volume, e.g., vol-AE4B946D.'),
  ),
  'VolumeType?': type(VolumeTypeSchema).and(
    type('unknown').describe(
      'One of the VolumeType enumeration values that describes the type of the volume.',
    ),
  ),
  'VolumeStatus?': type(VolumeStatusSchema).and(
    type('unknown').describe(
      'One of the VolumeStatus values that indicates the state of the storage volume.',
    ),
  ),
  'VolumeAttachmentStatus?': type(VolumeAttachmentStatusSchema).and(
    type('unknown').describe(
      'A value that indicates whether a storage volume is attached to or detached from a gateway. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#attach-detach-volume">Moving your volumes to a different gateway</a>.',
    ),
  ),
  'VolumeSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of the volume capacity.'),
  ),
  'VolumeProgress?': type(DoubleObjectSchema).and(
    type('unknown').describe(
      'Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the cached volume is not restoring or bootstrapping.',
    ),
  ),
  'SourceSnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe(
      'If the cached volume was created from a snapshot, this field contains the snapshot ID used, e.g., snap-78e22663. Otherwise, this field is not included.',
    ),
  ),
  'VolumeiSCSIAttributes?': type(VolumeiSCSIAttributesSchema).and(
    type('unknown').describe(
      'An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.',
    ),
  ),
  'CreatedDate?': type(CreatedDateSchema).and(
    type('unknown').describe(
      'The date the volume was created. Volumes created prior to March 28, 2017 don’t have this timestamp.',
    ),
  ),
  'VolumeUsedInBytes?': type(VolumeUsedInBytesSchema).and(
    type('unknown').describe(
      '<p>The size of the data stored on the volume in bytes. This value is calculated based on the number of blocks that are touched, instead of the actual amount of data written. This value can be useful for sequential write patterns but less accurate for random write patterns. <code>VolumeUsedInBytes</code> is different from the compressed size of the volume, which is the value that is used to calculate your bill.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> <p>If you use a delete tool that overwrites the data on your volume with random data, your usage will not be reduced. This is because the random data is not compressible. If you want to reduce the amount of billed storage on your volume, we recommend overwriting your files with zeros to compress the data to a negligible amount of actual storage.</p> </note>',
    ),
  ),
  'KMSKey?': KMSKeySchema,
  'TargetName?': type(TargetNameSchema).and(
    type('unknown').describe(
      "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
    ),
  ),
}).describe('Describes an iSCSI cached volume.')

export type CachediSCSIVolume = typeof CachediSCSIVolumeSchema.infer

export const CachediSCSIVolumesSchema = type(CachediSCSIVolumeSchema).array()

export type CachediSCSIVolumes = typeof CachediSCSIVolumesSchema.infer

export const DescribeCachediSCSIVolumesOutputSchema = type({
  'CachediSCSIVolumes?': type(CachediSCSIVolumesSchema).and(
    type('unknown').describe(
      'An array of objects where each object contains metadata about one cached volume.',
    ),
  ),
}).describe('A JSON object containing the following fields:')

export type DescribeCachediSCSIVolumesOutput = typeof DescribeCachediSCSIVolumesOutputSchema.infer

export const VolumeARNsSchema = type(VolumeARNSchema).array()

export type VolumeARNs = typeof VolumeARNsSchema.infer

export const DescribeCachediSCSIVolumesInputSchema = type({
  VolumeARNs: type(VolumeARNsSchema).and(
    type('unknown').describe(
      'An array of strings where each string represents the Amazon Resource Name (ARN) of a cached volume. All of the specified cached volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.',
    ),
  ),
})

export type DescribeCachediSCSIVolumesInput = typeof DescribeCachediSCSIVolumesInputSchema.infer

export const ChapSecretSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ChapSecret = typeof ChapSecretSchema.infer

export const ChapInfoSchema = type({
  'TargetARN?': type(TargetARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the volume.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
    ),
  ),
  'SecretToAuthenticateInitiator?': type(ChapSecretSchema).and(
    type('unknown').describe(
      'The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.',
    ),
  ),
  'InitiatorName?': type(IqnNameSchema).and(
    type('unknown').describe('The iSCSI initiator that connects to the target.'),
  ),
  'SecretToAuthenticateTarget?': type(ChapSecretSchema).and(
    type('unknown').describe(
      'The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g., Windows client).',
    ),
  ),
}).describe(
  'Describes Challenge-Handshake Authentication Protocol (CHAP) information that supports authentication between your gateway and iSCSI initiators.',
)

export type ChapInfo = typeof ChapInfoSchema.infer

export const ChapCredentialsSchema = type(ChapInfoSchema).array()

export type ChapCredentials = typeof ChapCredentialsSchema.infer

export const DescribeChapCredentialsOutputSchema = type({
  'ChapCredentials?': type(ChapCredentialsSchema).and(
    type('unknown').describe(
      '<p>An array of <a>ChapInfo</a> objects that represent CHAP credentials. Each object in the array contains CHAP credential information for one target-initiator pair. If no CHAP credentials are set, an empty array is returned. CHAP credential information is provided in a JSON object with the following fields:</p> <ul> <li> <p> <b>InitiatorName</b>: The iSCSI initiator that connects to the target.</p> </li> <li> <p> <b>SecretToAuthenticateInitiator</b>: The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.</p> </li> <li> <p> <b>SecretToAuthenticateTarget</b>: The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g. Windows client).</p> </li> <li> <p> <b>TargetARN</b>: The Amazon Resource Name (ARN) of the storage volume.</p> </li> </ul>',
    ),
  ),
}).describe('A JSON object containing the following fields:')

export type DescribeChapCredentialsOutput = typeof DescribeChapCredentialsOutputSchema.infer

export const DescribeChapCredentialsInputSchema = type({
  TargetARN: type(TargetARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
    ),
  ),
}).describe('A JSON object containing the Amazon Resource Name (ARN) of the iSCSI volume target.')

export type DescribeChapCredentialsInput = typeof DescribeChapCredentialsInputSchema.infer

export const FileSystemAssociationStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type FileSystemAssociationStatus = typeof FileSystemAssociationStatusSchema.infer

export const FileSystemAssociationSyncErrorCodeSchema = type('string')

export type FileSystemAssociationSyncErrorCode =
  typeof FileSystemAssociationSyncErrorCodeSchema.infer

export const FileSystemAssociationStatusDetailSchema = type({
  'ErrorCode?': type(FileSystemAssociationSyncErrorCodeSchema).and(
    type('unknown').describe('The error code for a given file system association status.'),
  ),
}).describe('Detailed information on file system association status.')

export type FileSystemAssociationStatusDetail = typeof FileSystemAssociationStatusDetailSchema.infer

export const FileSystemAssociationStatusDetailsSchema = type(
  FileSystemAssociationStatusDetailSchema,
).array()

export type FileSystemAssociationStatusDetails =
  typeof FileSystemAssociationStatusDetailsSchema.infer

export const FileSystemAssociationInfoSchema = type({
  'FileSystemAssociationARN?': type(FileSystemAssociationARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the file system association.'),
  ),
  'LocationARN?': type(FileSystemLocationARNSchema).and(
    type('unknown').describe(
      'The ARN of the backend Amazon FSx file system used for storing file data. For information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_FileSystem.html">FileSystem</a> in the <i>Amazon FSx API Reference</i>.',
    ),
  ),
  'FileSystemAssociationStatus?': type(FileSystemAssociationStatusSchema).and(
    type('unknown').describe(
      'The status of the file system association. Valid Values: <code>AVAILABLE</code> | <code>CREATING</code> | <code>DELETING</code> | <code>FORCE_DELETING</code> | <code>UPDATING</code> | <code>ERROR</code> ',
    ),
  ),
  'AuditDestinationARN?': type(AuditDestinationARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the storage used for the audit logs.',
    ),
  ),
  'GatewayARN?': GatewayARNSchema,
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of up to 50 tags assigned to the SMB file share, sorted alphabetically by key name. Each tag is a key-value pair.',
    ),
  ),
  'CacheAttributes?': CacheAttributesSchema,
  'EndpointNetworkConfiguration?': type(EndpointNetworkConfigurationSchema).and(
    type('unknown').describe(
      "<p>Specifies network configuration information for the gateway associated with the Amazon FSx file system.</p> <note> <p>If multiple file systems are associated with this gateway, this parameter's <code>IpAddresses</code> field is required.</p> </note>",
    ),
  ),
  'FileSystemAssociationStatusDetails?': type(FileSystemAssociationStatusDetailsSchema).and(
    type('unknown').describe(
      'An array containing the FileSystemAssociationStatusDetail data type, which provides detailed information on file system association status.',
    ),
  ),
}).describe(
  'Describes the object returned by <code>DescribeFileSystemAssociations</code> that describes a created file system association.',
)

export type FileSystemAssociationInfo = typeof FileSystemAssociationInfoSchema.infer

export const FileSystemAssociationInfoListSchema = type(FileSystemAssociationInfoSchema).array()

export type FileSystemAssociationInfoList = typeof FileSystemAssociationInfoListSchema.infer

export const DescribeFileSystemAssociationsOutputSchema = type({
  'FileSystemAssociationInfoList?': type(FileSystemAssociationInfoListSchema).and(
    type('unknown').describe(
      'An array containing the <code>FileSystemAssociationInfo</code> data type of each file system association to be described. ',
    ),
  ),
})

export type DescribeFileSystemAssociationsOutput =
  typeof DescribeFileSystemAssociationsOutputSchema.infer

export const FileSystemAssociationARNListSchema = type(
  type(FileSystemAssociationARNSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type FileSystemAssociationARNList = typeof FileSystemAssociationARNListSchema.infer

export const DescribeFileSystemAssociationsInputSchema = type({
  FileSystemAssociationARNList: type(FileSystemAssociationARNListSchema).and(
    type('unknown').describe(
      'An array containing the Amazon Resource Name (ARN) of each file system association to be described.',
    ),
  ),
})

export type DescribeFileSystemAssociationsInput =
  typeof DescribeFileSystemAssociationsInputSchema.infer

export const GatewayIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type GatewayId = typeof GatewayIdSchema.infer

export const GatewayStateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type GatewayState = typeof GatewayStateSchema.infer

export const NetworkInterfaceSchema = type({
  'Ipv4Address?': type(StringSchema).and(
    type('unknown').describe('The Internet Protocol version 4 (IPv4) address of the interface.'),
  ),
  'MacAddress?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Media Access Control (MAC) address of the interface.</p> <note> <p>This is currently unsupported and will not be returned in output.</p> </note>',
    ),
  ),
  'Ipv6Address?': type(StringSchema).and(
    type('unknown').describe(
      'The Internet Protocol version 6 (IPv6) address of the interface. <i>Currently not supported</i>.',
    ),
  ),
}).describe("Describes a gateway's network interface.")

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const GatewayNetworkInterfacesSchema = type(NetworkInterfaceSchema).array()

export type GatewayNetworkInterfaces = typeof GatewayNetworkInterfacesSchema.infer

export const NextUpdateAvailabilityDateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type NextUpdateAvailabilityDate = typeof NextUpdateAvailabilityDateSchema.infer

export const LastSoftwareUpdateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type LastSoftwareUpdate = typeof LastSoftwareUpdateSchema.infer

export const Ec2InstanceIdSchema = type('string')

export type Ec2InstanceId = typeof Ec2InstanceIdSchema.infer

export const Ec2InstanceRegionSchema = type('string')

export type Ec2InstanceRegion = typeof Ec2InstanceRegionSchema.infer

export const CloudWatchLogGroupARNSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 562 || ctx.mustBe('at most 562 characters'),
)

export type CloudWatchLogGroupARN = typeof CloudWatchLogGroupARNSchema.infer

export const HostEnvironmentSchema = type(
  "'VMWARE' | 'HYPER-V' | 'EC2' | 'KVM' | 'OTHER' | 'SNOWBALL'",
)

export type HostEnvironment = typeof HostEnvironmentSchema.infer

export const EndpointTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type EndpointType = typeof EndpointTypeSchema.infer

export const SoftwareUpdatesEndDateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type SoftwareUpdatesEndDate = typeof SoftwareUpdatesEndDateSchema.infer

export const DeprecationDateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type DeprecationDate = typeof DeprecationDateSchema.infer

export const GatewayCapacitySchema = type("'Small' | 'Medium' | 'Large'")

export type GatewayCapacity = typeof GatewayCapacitySchema.infer

export const SupportedGatewayCapacitiesSchema = type(GatewayCapacitySchema).array()

export type SupportedGatewayCapacities = typeof SupportedGatewayCapacitiesSchema.infer

export const HostEnvironmentIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HostEnvironmentId = typeof HostEnvironmentIdSchema.infer

export const DescribeGatewayInformationOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'GatewayId?': type(GatewayIdSchema).and(
    type('unknown').describe(
      'The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.',
    ),
  ),
  'GatewayName?': type(StringSchema).and(
    type('unknown').describe('The name you configured for your gateway.'),
  ),
  'GatewayTimezone?': type(GatewayTimezoneSchema).and(
    type('unknown').describe('A value that indicates the time zone configured for the gateway.'),
  ),
  'GatewayState?': type(GatewayStateSchema).and(
    type('unknown').describe('A value that indicates the operating state of the gateway.'),
  ),
  'GatewayNetworkInterfaces?': type(GatewayNetworkInterfacesSchema).and(
    type('unknown').describe(
      'A <a>NetworkInterface</a> array that contains descriptions of the gateway network interfaces.',
    ),
  ),
  'GatewayType?': type(GatewayTypeSchema).and(type('unknown').describe('The type of the gateway.')),
  'NextUpdateAvailabilityDate?': type(NextUpdateAvailabilityDateSchema).and(
    type('unknown').describe(
      'The date on which an update to the gateway is available. This date is in the time zone of the gateway. If the gateway is not available for an update this field is not returned in the response.',
    ),
  ),
  'LastSoftwareUpdate?': type(LastSoftwareUpdateSchema).and(
    type('unknown').describe(
      'The date on which the last software update was applied to the gateway. If the gateway has never been updated, this field does not return a value in the response. This only only exist and returns once it have been chosen and set by the SGW service, based on the OS version of the gateway VM',
    ),
  ),
  'Ec2InstanceId?': type(Ec2InstanceIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon EC2 instance that was used to launch the gateway.',
    ),
  ),
  'Ec2InstanceRegion?': type(Ec2InstanceRegionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where the Amazon EC2 instance is located.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of up to 50 tags assigned to the gateway, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
    ),
  ),
  'VPCEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The configuration settings for the virtual private cloud (VPC) endpoint for your gateway.',
    ),
  ),
  'CloudWatchLogGroupARN?': type(CloudWatchLogGroupARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that is used to monitor events in the gateway. This field only only exist and returns once it have been chosen and set by the SGW service, based on the OS version of the gateway VM',
    ),
  ),
  'HostEnvironment?': type(HostEnvironmentSchema).and(
    type('unknown').describe(
      'The type of hardware or software platform on which the gateway is running.',
    ),
  ),
  'EndpointType?': type(EndpointTypeSchema).and(
    type('unknown').describe(
      '<p>The type of endpoint for your gateway.</p> <p>Valid Values: <code>STANDARD</code> | <code>FIPS</code> </p>',
    ),
  ),
  'SoftwareUpdatesEndDate?': type(SoftwareUpdatesEndDateSchema).and(
    type('unknown').describe(
      'Date after which this gateway will not receive software updates for new features.',
    ),
  ),
  'DeprecationDate?': type(DeprecationDateSchema).and(
    type('unknown').describe(
      'Date after which this gateway will not receive software updates for new features and bug fixes.',
    ),
  ),
  'GatewayCapacity?': type(GatewayCapacitySchema).and(
    type('unknown').describe("Specifies the size of the gateway's metadata cache."),
  ),
  'SupportedGatewayCapacities?': type(SupportedGatewayCapacitiesSchema).and(
    type('unknown').describe(
      'A list of the metadata cache sizes that the gateway can support based on its current hardware specifications.',
    ),
  ),
  'HostEnvironmentId?': type(HostEnvironmentIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the specific instance of the host platform running the gateway. This value is only available for certain host environments, and its format depends on the host environment type.',
    ),
  ),
}).describe('A JSON object containing the following fields:')

export type DescribeGatewayInformationOutput = typeof DescribeGatewayInformationOutputSchema.infer

export const DescribeGatewayInformationInputSchema = type({
  GatewayARN: GatewayARNSchema,
}).describe('A JSON object containing the ID of the gateway.')

export type DescribeGatewayInformationInput = typeof DescribeGatewayInformationInputSchema.infer

export const DayOfMonthSchema = type('number.integer >= 1 & number.integer <= 28')

export type DayOfMonth = typeof DayOfMonthSchema.infer

export const DescribeMaintenanceStartTimeOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'HourOfDay?': type(HourOfDaySchema).and(
    type('unknown').describe(
      'The hour component of the maintenance start time represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
    ),
  ),
  'MinuteOfHour?': type(MinuteOfHourSchema).and(
    type('unknown').describe(
      'The minute component of the maintenance start time represented as <i>mm</i>, where <i>mm</i> is the minute (0 to 59). The minute of the hour is in the time zone of the gateway.',
    ),
  ),
  'DayOfWeek?': type(DayOfWeekSchema).and(
    type('unknown').describe(
      'An ordinal number between 0 and 6 that represents the day of the week, where 0 represents Sunday and 6 represents Saturday. The day of week is in the time zone of the gateway.',
    ),
  ),
  'DayOfMonth?': type(DayOfMonthSchema).and(
    type('unknown').describe(
      'The day of the month component of the maintenance start time represented as an ordinal number from 1 to 28, where 1 represents the first day of the month and 28 represents the last day of the month.',
    ),
  ),
  'Timezone?': type(GatewayTimezoneSchema).and(
    type('unknown').describe(
      'A value that indicates the time zone that is set for the gateway. The start time and day of week specified should be in the time zone of the gateway.',
    ),
  ),
}).describe(
  '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DescribeMaintenanceStartTimeOutput$DayOfMonth</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$DayOfWeek</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$HourOfDay</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$MinuteOfHour</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$Timezone</a> </p> </li> </ul>',
)

export type DescribeMaintenanceStartTimeOutput =
  typeof DescribeMaintenanceStartTimeOutputSchema.infer

export const DescribeMaintenanceStartTimeInputSchema = type({
  GatewayARN: GatewayARNSchema,
}).describe('A JSON object containing the Amazon Resource Name (ARN) of the gateway.')

export type DescribeMaintenanceStartTimeInput = typeof DescribeMaintenanceStartTimeInputSchema.infer

export const FileShareIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
  .describe('The ID of the file share.')

export type FileShareId = typeof FileShareIdSchema.infer

export const FileShareStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    '<p>The status of the file share.</p> <p>Valid Values: <code>CREATING</code> | <code>UPDATING</code> | <code>AVAILABLE</code> | <code>DELETING</code> </p>',
  )

export type FileShareStatus = typeof FileShareStatusSchema.infer

export const PathSchema = type('string').describe(
  'The file share path used by the NFS client to identify the mount point.',
)

export type Path = typeof PathSchema.infer

export const NFSFileShareInfoSchema = type({
  'NFSFileShareDefaults?': NFSFileShareDefaultsSchema,
  'FileShareARN?': FileShareARNSchema,
  'FileShareId?': FileShareIdSchema,
  'FileShareStatus?': FileShareStatusSchema,
  'GatewayARN?': GatewayARNSchema,
  'KMSEncrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'KMSKey?': KMSKeySchema,
  'Path?': PathSchema,
  'Role?': RoleSchema,
  'LocationARN?': LocationARNSchema,
  'DefaultStorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
    ),
  ),
  'ObjectACL?': ObjectACLSchema,
  'ClientList?': FileShareClientListSchema,
  'Squash?': SquashSchema,
  'ReadOnly?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'GuessMIMETypeEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'RequesterPays?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of up to 50 tags assigned to the NFS file share, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
    ),
  ),
  'FileShareName?': type(FileShareNameSchema).and(
    type('unknown').describe(
      '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
    ),
  ),
  'CacheAttributes?': type(CacheAttributesSchema).and(
    type('unknown').describe('Refresh cache information for the file share.'),
  ),
  'NotificationPolicy?': type(NotificationPolicySchema).and(
    type('unknown').describe(
      '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
    ),
  ),
  'VPCEndpointDNSName?': type(DNSHostNameSchema).and(
    type('unknown').describe(
      '<p>Specifies the DNS name for the VPC endpoint that the NFS file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
    ),
  ),
  'BucketRegion?': type(RegionIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the Region of the S3 bucket where the NFS file share stores files.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
    ),
  ),
  'AuditDestinationARN?': type(AuditDestinationARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
  ),
}).describe(
  'The Unix file permissions and ownership information assigned, by default, to native S3 objects when an S3 File Gateway discovers them in S3 buckets. This operation is only supported in S3 File Gateways.',
)

export type NFSFileShareInfo = typeof NFSFileShareInfoSchema.infer

export const NFSFileShareInfoListSchema = type(NFSFileShareInfoSchema).array()

export type NFSFileShareInfoList = typeof NFSFileShareInfoListSchema.infer

export const DescribeNFSFileSharesOutputSchema = type({
  'NFSFileShareInfoList?': type(NFSFileShareInfoListSchema).and(
    type('unknown').describe('An array containing a description for each requested file share.'),
  ),
}).describe('DescribeNFSFileSharesOutput')

export type DescribeNFSFileSharesOutput = typeof DescribeNFSFileSharesOutputSchema.infer

export const FileShareARNListSchema = type(type(FileShareARNSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type FileShareARNList = typeof FileShareARNListSchema.infer

export const DescribeNFSFileSharesInputSchema = type({
  FileShareARNList: type(FileShareARNListSchema).and(
    type('unknown').describe(
      'An array containing the Amazon Resource Name (ARN) of each file share to be described.',
    ),
  ),
}).describe('DescribeNFSFileSharesInput')

export type DescribeNFSFileSharesInput = typeof DescribeNFSFileSharesInputSchema.infer

export const SMBFileShareInfoSchema = type({
  'FileShareARN?': FileShareARNSchema,
  'FileShareId?': FileShareIdSchema,
  'FileShareStatus?': FileShareStatusSchema,
  'GatewayARN?': GatewayARNSchema,
  'KMSEncrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'KMSKey?': KMSKeySchema,
  'Path?': type(PathSchema).and(
    type('unknown').describe(
      'The file share path used by the SMB client to identify the mount point.',
    ),
  ),
  'Role?': RoleSchema,
  'LocationARN?': LocationARNSchema,
  'DefaultStorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
    ),
  ),
  'ObjectACL?': ObjectACLSchema,
  'ReadOnly?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'GuessMIMETypeEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'RequesterPays?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'SMBACLEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>If this value is set to <code>true</code>, it indicates that access control list (ACL) is enabled on the SMB file share. If it is set to <code>false</code>, it indicates that file and directory permissions are mapped to the POSIX permission.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p>',
    ),
  ),
  'AccessBasedEnumeration?': type(Boolean2Schema).and(
    type('unknown').describe('Indicates whether <code>AccessBasedEnumeration</code> is enabled.'),
  ),
  'AdminUserList?': type(UserListSchema).and(
    type('unknown').describe(
      'A list of users or groups in the Active Directory that have administrator rights to the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
    ),
  ),
  'ValidUserList?': type(UserListSchema).and(
    type('unknown').describe(
      'A list of users or groups in the Active Directory that are allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
    ),
  ),
  'InvalidUserList?': type(UserListSchema).and(
    type('unknown').describe(
      'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
    ),
  ),
  'AuditDestinationARN?': type(AuditDestinationARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
  ),
  'Authentication?': AuthenticationSchema,
  'CaseSensitivity?': type(CaseSensitivitySchema).and(
    type('unknown').describe(
      'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of up to 50 tags assigned to the SMB file share, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
    ),
  ),
  'FileShareName?': type(FileShareNameSchema).and(
    type('unknown').describe(
      '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
    ),
  ),
  'CacheAttributes?': type(CacheAttributesSchema).and(
    type('unknown').describe('Refresh cache information for the file share.'),
  ),
  'NotificationPolicy?': type(NotificationPolicySchema).and(
    type('unknown').describe(
      '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
    ),
  ),
  'VPCEndpointDNSName?': type(DNSHostNameSchema).and(
    type('unknown').describe(
      '<p>Specifies the DNS name for the VPC endpoint that the SMB file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
    ),
  ),
  'BucketRegion?': type(RegionIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the Region of the S3 bucket where the SMB file share stores files.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
    ),
  ),
  'OplocksEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
}).describe(
  'The Windows file permissions and ownership information assigned, by default, to native S3 objects when S3 File Gateway discovers them in S3 buckets. This operation is only supported for S3 File Gateways.',
)

export type SMBFileShareInfo = typeof SMBFileShareInfoSchema.infer

export const SMBFileShareInfoListSchema = type(SMBFileShareInfoSchema).array()

export type SMBFileShareInfoList = typeof SMBFileShareInfoListSchema.infer

export const DescribeSMBFileSharesOutputSchema = type({
  'SMBFileShareInfoList?': type(SMBFileShareInfoListSchema).and(
    type('unknown').describe('An array containing a description for each requested file share.'),
  ),
}).describe('DescribeSMBFileSharesOutput')

export type DescribeSMBFileSharesOutput = typeof DescribeSMBFileSharesOutputSchema.infer

export const DescribeSMBFileSharesInputSchema = type({
  FileShareARNList: type(FileShareARNListSchema).and(
    type('unknown').describe(
      'An array containing the Amazon Resource Name (ARN) of each file share to be described.',
    ),
  ),
}).describe('DescribeSMBFileSharesInput')

export type DescribeSMBFileSharesInput = typeof DescribeSMBFileSharesInputSchema.infer

export const DomainNameSchema = type('string')
  .and(/^([a-zA-Z0-9]+[\\.-])+([a-zA-Z0-9])+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const ActiveDirectoryStatusSchema = type(
  "'ACCESS_DENIED' | 'DETACHED' | 'JOINED' | 'JOINING' | 'NETWORK_ERROR' | 'TIMEOUT' | 'UNKNOWN_ERROR'",
)

export type ActiveDirectoryStatus = typeof ActiveDirectoryStatusSchema.infer

export const SMBSecurityStrategySchema = type(
  "'ClientSpecified' | 'MandatorySigning' | 'MandatoryEncryption'",
)

export type SMBSecurityStrategy = typeof SMBSecurityStrategySchema.infer

export const SMBLocalGroupsSchema = type({
  'GatewayAdmins?': type(UserListSchema).and(
    type('unknown').describe(
      '<p>A list of Active Directory users and groups that have local Gateway Admin permissions. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>DOMAIN\\group1</code>, and <code>group1</code>.</p> <p>Gateway Admins can use the Shared Folders Microsoft Management Console snap-in to force-close files that are open and locked.</p>',
    ),
  ),
}).describe(
  'A list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
)

export type SMBLocalGroups = typeof SMBLocalGroupsSchema.infer

export const DescribeSMBSettingsOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain that the gateway is joined to.'),
  ),
  'ActiveDirectoryStatus?': type(ActiveDirectoryStatusSchema).and(
    type('unknown').describe(
      "<p>Indicates the status of a gateway that is a member of the Active Directory domain.</p> <ul> <li> <p> <code>ACCESS_DENIED</code>: Indicates that the <code>JoinDomain</code> operation failed due to an authentication error.</p> </li> <li> <p> <code>DETACHED</code>: Indicates that gateway is not joined to a domain.</p> </li> <li> <p> <code>JOINED</code>: Indicates that the gateway has successfully joined a domain.</p> </li> <li> <p> <code>JOINING</code>: Indicates that a <code>JoinDomain</code> operation is in progress.</p> </li> <li> <p> <code>NETWORK_ERROR</code>: Indicates that <code>JoinDomain</code> operation failed due to a network or connectivity error.</p> </li> <li> <p> <code>TIMEOUT</code>: Indicates that the <code>JoinDomain</code> operation failed because the operation didn't complete within the allotted time.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code>: Indicates that the <code>JoinDomain</code> operation failed due to another type of error.</p> </li> </ul>",
    ),
  ),
  'SMBGuestPasswordSet?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>This value is <code>true</code> if a password for the guest user <code>smbguest</code> is set, otherwise <code>false</code>. Only supported for S3 File Gateways.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'SMBSecurityStrategy?': type(SMBSecurityStrategySchema).and(
    type('unknown').describe(
      '<p>The type of security strategy that was specified for file gateway.</p> <ul> <li> <p> <code>ClientSpecified</code>: If you use this option, requests are established based on what is negotiated by the client. This option is recommended when you want to maximize compatibility across different clients in your environment. Only supported for S3 File Gateways.</p> </li> <li> <p> <code>MandatorySigning</code>: If you use this option, file gateway only allows connections from SMBv2 or SMBv3 clients that have signing enabled. This option works with SMB clients on Microsoft Windows Vista, Windows Server 2008 or newer.</p> </li> <li> <p> <code>MandatoryEncryption</code>: If you use this option, file gateway only allows connections from SMBv3 clients that have encryption enabled. This option is highly recommended for environments that handle sensitive data. This option works with SMB clients on Microsoft Windows 8, Windows Server 2012 or newer.</p> </li> </ul>',
    ),
  ),
  'FileSharesVisible?': type(Boolean2Schema).and(
    type('unknown').describe(
      'The shares on this gateway appear when listing shares. Only supported for S3 File Gateways. ',
    ),
  ),
  'SMBLocalGroups?': type(SMBLocalGroupsSchema).and(
    type('unknown').describe(
      'A list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
    ),
  ),
})

export type DescribeSMBSettingsOutput = typeof DescribeSMBSettingsOutputSchema.infer

export const DescribeSMBSettingsInputSchema = type({ GatewayARN: GatewayARNSchema })

export type DescribeSMBSettingsInput = typeof DescribeSMBSettingsInputSchema.infer

export const RecurrenceInHoursSchema = type('number.integer >= 1 & number.integer <= 24')

export type RecurrenceInHours = typeof RecurrenceInHoursSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Description = typeof DescriptionSchema.infer

export const DescribeSnapshotScheduleOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume that was specified in the request.',
    ),
  ),
  'StartAt?': type(HourOfDaySchema).and(
    type('unknown').describe(
      'The hour of the day at which the snapshot schedule begins represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
    ),
  ),
  'RecurrenceInHours?': type(RecurrenceInHoursSchema).and(
    type('unknown').describe('The number of hours between snapshots.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The snapshot description.'),
  ),
  'Timezone?': type(GatewayTimezoneSchema).and(
    type('unknown').describe('A value that indicates the time zone of the gateway.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of up to 50 tags assigned to the snapshot schedule, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
    ),
  ),
})

export type DescribeSnapshotScheduleOutput = typeof DescribeSnapshotScheduleOutputSchema.infer

export const DescribeSnapshotScheduleInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
    ),
  ),
}).describe(
  'A JSON object containing the <a>DescribeSnapshotScheduleInput$VolumeARN</a> of the volume.',
)

export type DescribeSnapshotScheduleInput = typeof DescribeSnapshotScheduleInputSchema.infer

export const StorediSCSIVolumeSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the storage volume.'),
  ),
  'VolumeId?': type(VolumeIdSchema).and(
    type('unknown').describe('The unique identifier of the volume, e.g., vol-AE4B946D.'),
  ),
  'VolumeType?': type(VolumeTypeSchema).and(
    type('unknown').describe(
      'One of the VolumeType enumeration values describing the type of the volume.',
    ),
  ),
  'VolumeStatus?': type(VolumeStatusSchema).and(
    type('unknown').describe(
      'One of the VolumeStatus values that indicates the state of the storage volume.',
    ),
  ),
  'VolumeAttachmentStatus?': type(VolumeAttachmentStatusSchema).and(
    type('unknown').describe(
      'A value that indicates whether a storage volume is attached to, detached from, or is in the process of detaching from a gateway. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#attach-detach-volume">Moving your volumes to a different gateway</a>.',
    ),
  ),
  'VolumeSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size of the volume in bytes.'),
  ),
  'VolumeProgress?': type(DoubleObjectSchema).and(
    type('unknown').describe(
      'Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the stored volume is not restoring or bootstrapping.',
    ),
  ),
  'VolumeDiskId?': type(DiskIdSchema).and(
    type('unknown').describe(
      'The ID of the local disk that was specified in the <a>CreateStorediSCSIVolume</a> operation.',
    ),
  ),
  'SourceSnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe(
      'If the stored volume was created from a snapshot, this field contains the snapshot ID used, e.g. snap-78e22663. Otherwise, this field is not included.',
    ),
  ),
  'PreservedExistingData?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates if when the stored volume was created, existing data on the underlying local disk was preserved.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'VolumeiSCSIAttributes?': type(VolumeiSCSIAttributesSchema).and(
    type('unknown').describe(
      'An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.',
    ),
  ),
  'CreatedDate?': type(CreatedDateSchema).and(
    type('unknown').describe(
      'The date the volume was created. Volumes created prior to March 28, 2017 don’t have this timestamp.',
    ),
  ),
  'VolumeUsedInBytes?': type(VolumeUsedInBytesSchema).and(
    type('unknown').describe(
      '<p>The size of the data stored on the volume in bytes. This value is calculated based on the number of blocks that are touched, instead of the actual amount of data written. This value can be useful for sequential write patterns but less accurate for random write patterns. <code>VolumeUsedInBytes</code> is different from the compressed size of the volume, which is the value that is used to calculate your bill.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> </note>',
    ),
  ),
  'KMSKey?': KMSKeySchema,
  'TargetName?': type(TargetNameSchema).and(
    type('unknown').describe(
      "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
    ),
  ),
}).describe('Describes an iSCSI stored volume.')

export type StorediSCSIVolume = typeof StorediSCSIVolumeSchema.infer

export const StorediSCSIVolumesSchema = type(StorediSCSIVolumeSchema).array()

export type StorediSCSIVolumes = typeof StorediSCSIVolumesSchema.infer

export const DescribeStorediSCSIVolumesOutputSchema = type({
  'StorediSCSIVolumes?': type(StorediSCSIVolumesSchema).and(
    type('unknown').describe(
      '<p>Describes a single unit of output from <a>DescribeStorediSCSIVolumes</a>. The following fields are returned:</p> <ul> <li> <p> <code>ChapEnabled</code>: Indicates whether mutual CHAP is enabled for the iSCSI target.</p> </li> <li> <p> <code>LunNumber</code>: The logical disk number.</p> </li> <li> <p> <code>NetworkInterfaceId</code>: The network interface ID of the stored volume that initiator use to map the stored volume as an iSCSI target.</p> </li> <li> <p> <code>NetworkInterfacePort</code>: The port used to communicate with iSCSI targets.</p> </li> <li> <p> <code>PreservedExistingData</code>: Indicates when the stored volume was created, existing data on the underlying local disk was preserved.</p> </li> <li> <p> <code>SourceSnapshotId</code>: If the stored volume was created from a snapshot, this field contains the snapshot ID used, e.g. <code>snap-1122aabb</code>. Otherwise, this field is not included.</p> </li> <li> <p> <code>StorediSCSIVolumes</code>: An array of StorediSCSIVolume objects where each object contains metadata about one stored volume.</p> </li> <li> <p> <code>TargetARN</code>: The Amazon Resource Name (ARN) of the volume target.</p> </li> <li> <p> <code>VolumeARN</code>: The Amazon Resource Name (ARN) of the stored volume.</p> </li> <li> <p> <code>VolumeDiskId</code>: The disk ID of the local disk that was specified in the <a>CreateStorediSCSIVolume</a> operation.</p> </li> <li> <p> <code>VolumeId</code>: The unique identifier of the storage volume, e.g. <code>vol-1122AABB</code>.</p> </li> <li> <p> <code>VolumeiSCSIAttributes</code>: An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.</p> </li> <li> <p> <code>VolumeProgress</code>: Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the stored volume is not restoring or bootstrapping.</p> </li> <li> <p> <code>VolumeSizeInBytes</code>: The size of the volume in bytes.</p> </li> <li> <p> <code>VolumeStatus</code>: One of the <code>VolumeStatus</code> values that indicates the state of the volume.</p> </li> <li> <p> <code>VolumeType</code>: One of the enumeration values describing the type of the volume. Currently, only <code>STORED</code> volumes are supported.</p> </li> </ul>',
    ),
  ),
})

export type DescribeStorediSCSIVolumesOutput = typeof DescribeStorediSCSIVolumesOutputSchema.infer

export const DescribeStorediSCSIVolumesInputSchema = type({
  VolumeARNs: type(VolumeARNsSchema).and(
    type('unknown').describe(
      'An array of strings where each string represents the Amazon Resource Name (ARN) of a stored volume. All of the specified stored volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.',
    ),
  ),
}).describe('A JSON object containing a list of <a>DescribeStorediSCSIVolumesInput$VolumeARNs</a>.')

export type DescribeStorediSCSIVolumesInput = typeof DescribeStorediSCSIVolumesInputSchema.infer

export const TapeArchiveStatusSchema = type('string')

export type TapeArchiveStatus = typeof TapeArchiveStatusSchema.infer

export const TapeUsageSchema = type('number.integer')

export type TapeUsage = typeof TapeUsageSchema.infer

export const TapeArchiveSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of an archived virtual tape.'),
  ),
  'TapeBarcode?': type(TapeBarcodeSchema).and(
    type('unknown').describe('The barcode that identifies the archived virtual tape.'),
  ),
  'TapeCreatedDate?': type(TimeSchema).and(
    type('unknown').describe('The date the virtual tape was created.'),
  ),
  'TapeSizeInBytes?': type(TapeSizeSchema).and(
    type('unknown').describe('The size, in bytes, of the archived virtual tape.'),
  ),
  'CompletionTime?': type(TimeSchema).and(
    type('unknown').describe(
      "<p>The time that the archiving of the virtual tape was completed.</p> <p>The default timestamp format is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
    ),
  ),
  'RetrievedTo?': type(GatewayARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the tape gateway that the virtual tape is being retrieved to.</p> <p>The virtual tape is retrieved from the virtual tape shelf (VTS).</p>',
    ),
  ),
  'TapeStatus?': type(TapeArchiveStatusSchema).and(
    type('unknown').describe('The current state of the archived virtual tape.'),
  ),
  'TapeUsedInBytes?': type(TapeUsageSchema).and(
    type('unknown').describe(
      '<p>The size, in bytes, of data stored on the virtual tape.</p> <note> <p>This value is not available for tapes created prior to May 13, 2015.</p> </note>',
    ),
  ),
  'KMSKey?': KMSKeySchema,
  'PoolId?': type(PoolIdSchema).and(
    type('unknown').describe(
      'The ID of the pool that was used to archive the tape. The tapes in this pool are archived in the S3 storage class that is associated with the pool.',
    ),
  ),
  'Worm?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> if the archived tape is stored as write-once-read-many (WORM).',
    ),
  ),
  'RetentionStartDate?': type(TimeSchema).and(
    type('unknown').describe(
      'If the archived tape is subject to tape retention lock, the date that the archived tape started being retained.',
    ),
  ),
  'PoolEntryDate?': type(TimeSchema).and(
    type('unknown').describe(
      "<p>The time that the tape entered the custom tape pool.</p> <p>The default timestamp format is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
    ),
  ),
}).describe('Represents a virtual tape that is archived in the virtual tape shelf (VTS).')

export type TapeArchive = typeof TapeArchiveSchema.infer

export const TapeArchivesSchema = type(TapeArchiveSchema).array()

export type TapeArchives = typeof TapeArchivesSchema.infer

export const MarkerSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Marker = typeof MarkerSchema.infer

export const DescribeTapeArchivesOutputSchema = type({
  'TapeArchives?': type(TapeArchivesSchema).and(
    type('unknown').describe(
      'An array of virtual tape objects in the virtual tape shelf (VTS). The description includes of the Amazon Resource Name (ARN) of the virtual tapes. The information returned includes the Amazon Resource Names (ARNs) of the tapes, size of the tapes, status of the tapes, progress of the description, and tape barcode.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which the virtual tapes that were fetched for description ended. Use this marker in your next request to fetch the next set of virtual tapes in the virtual tape shelf (VTS). If there are no more virtual tapes to describe, this field does not appear in the response.',
    ),
  ),
}).describe('DescribeTapeArchivesOutput')

export type DescribeTapeArchivesOutput = typeof DescribeTapeArchivesOutputSchema.infer

export const DescribeTapeArchivesInputSchema = type({
  'TapeARNs?': type(TapeARNsSchema).and(
    type('unknown').describe(
      'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin describing virtual tapes.',
    ),
  ),
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      'Specifies that the number of virtual tapes described be limited to the specified number.',
    ),
  ),
}).describe('DescribeTapeArchivesInput')

export type DescribeTapeArchivesInput = typeof DescribeTapeArchivesInputSchema.infer

export const TapeRecoveryPointStatusSchema = type('string')

export type TapeRecoveryPointStatus = typeof TapeRecoveryPointStatusSchema.infer

export const TapeRecoveryPointInfoSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the virtual tape.'),
  ),
  'TapeRecoveryPointTime?': type(TimeSchema).and(
    type('unknown').describe(
      "<p>The time when the point-in-time view of the virtual tape was replicated for later recovery.</p> <p>The default timestamp format of the tape recovery point time is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
    ),
  ),
  'TapeSizeInBytes?': type(TapeSizeSchema).and(
    type('unknown').describe('The size, in bytes, of the virtual tapes to recover.'),
  ),
  'TapeStatus?': type(TapeRecoveryPointStatusSchema).and(
    type('unknown').describe('The status of the virtual tapes.'),
  ),
}).describe('Describes a recovery point.')

export type TapeRecoveryPointInfo = typeof TapeRecoveryPointInfoSchema.infer

export const TapeRecoveryPointInfosSchema = type(TapeRecoveryPointInfoSchema).array()

export type TapeRecoveryPointInfos = typeof TapeRecoveryPointInfosSchema.infer

export const DescribeTapeRecoveryPointsOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'TapeRecoveryPointInfos?': type(TapeRecoveryPointInfosSchema).and(
    type('unknown').describe(
      'An array of TapeRecoveryPointInfos that are available for the specified gateway.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      '<p>An opaque string that indicates the position at which the virtual tape recovery points that were listed for description ended.</p> <p>Use this marker in your next request to list the next set of virtual tape recovery points in the list. If there are no more recovery points to describe, this field does not appear in the response.</p>',
    ),
  ),
}).describe('DescribeTapeRecoveryPointsOutput')

export type DescribeTapeRecoveryPointsOutput = typeof DescribeTapeRecoveryPointsOutputSchema.infer

export const DescribeTapeRecoveryPointsInputSchema = type({
  GatewayARN: GatewayARNSchema,
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin describing the virtual tape recovery points.',
    ),
  ),
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      'Specifies that the number of virtual tape recovery points that are described be limited to the specified number.',
    ),
  ),
}).describe('DescribeTapeRecoveryPointsInput')

export type DescribeTapeRecoveryPointsInput = typeof DescribeTapeRecoveryPointsInputSchema.infer

export const TapeStatusSchema = type('string')

export type TapeStatus = typeof TapeStatusSchema.infer

export const VTLDeviceARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type VTLDeviceARN = typeof VTLDeviceARNSchema.infer

export const TapeSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the virtual tape.'),
  ),
  'TapeBarcode?': type(TapeBarcodeSchema).and(
    type('unknown').describe('The barcode that identifies a specific virtual tape.'),
  ),
  'TapeCreatedDate?': type(TimeSchema).and(
    type('unknown').describe('The date the virtual tape was created.'),
  ),
  'TapeSizeInBytes?': type(TapeSizeSchema).and(
    type('unknown').describe('The size, in bytes, of the virtual tape capacity.'),
  ),
  'TapeStatus?': type(TapeStatusSchema).and(
    type('unknown').describe('The current state of the virtual tape.'),
  ),
  'VTLDevice?': type(VTLDeviceARNSchema).and(
    type('unknown').describe(
      'The virtual tape library (VTL) device that the virtual tape is associated with.',
    ),
  ),
  'Progress?': type(DoubleObjectSchema).and(
    type('unknown').describe(
      '<p>For archiving virtual tapes, indicates how much data remains to be uploaded before archiving is complete.</p> <p>Range: 0 (not started) to 100 (complete).</p>',
    ),
  ),
  'TapeUsedInBytes?': type(TapeUsageSchema).and(
    type('unknown').describe(
      '<p>The size, in bytes, of data stored on the virtual tape.</p> <note> <p>This value is not available for tapes created prior to May 13, 2015.</p> </note>',
    ),
  ),
  'KMSKey?': KMSKeySchema,
  'PoolId?': type(PoolIdSchema).and(
    type('unknown').describe(
      'The ID of the pool that contains tapes that will be archived. The tapes in this pool are archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
    ),
  ),
  'Worm?': type(BooleanSchema).and(
    type('unknown').describe(
      'If the tape is archived as write-once-read-many (WORM), this value is <code>true</code>.',
    ),
  ),
  'RetentionStartDate?': type(TimeSchema).and(
    type('unknown').describe(
      'The date that the tape is first archived with tape retention lock enabled.',
    ),
  ),
  'PoolEntryDate?': type(TimeSchema).and(
    type('unknown').describe('The date that the tape enters a custom tape pool.'),
  ),
}).describe('Describes a virtual tape object.')

export type Tape = typeof TapeSchema.infer

export const TapesSchema = type(TapeSchema).array()

export type Tapes = typeof TapesSchema.infer

export const DescribeTapesOutputSchema = type({
  'Tapes?': type(TapesSchema).and(
    type('unknown').describe('An array of virtual tape descriptions.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      '<p>An opaque string that can be used as part of a subsequent <code>DescribeTapes</code> call to retrieve the next page of results.</p> <p>If a response does not contain a marker, then there are no more results to be retrieved.</p>',
    ),
  ),
}).describe('DescribeTapesOutput')

export type DescribeTapesOutput = typeof DescribeTapesOutputSchema.infer

export const DescribeTapesInputSchema = type({
  GatewayARN: GatewayARNSchema,
  'TapeARNs?': type(TapeARNsSchema).and(
    type('unknown').describe(
      'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe. If this parameter is not specified, Tape gateway returns a description of all virtual tapes associated with the specified gateway.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      '<p>A marker value, obtained in a previous call to <code>DescribeTapes</code>. This marker indicates which page of results to retrieve.</p> <p>If not specified, the first page of results is retrieved.</p>',
    ),
  ),
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      '<p>Specifies that the number of virtual tapes described be limited to the specified number.</p> <note> <p>Amazon Web Services may impose its own limit, if this field is not set.</p> </note>',
    ),
  ),
}).describe('DescribeTapesInput')

export type DescribeTapesInput = typeof DescribeTapesInputSchema.infer

export const DescribeUploadBufferOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'DiskIds?': type(DiskIdsSchema).and(
    type('unknown').describe(
      "An array of the gateway's local disk IDs that are configured as working storage. Each local disk ID is specified as a string (minimum length of 1 and maximum length of 300). If no local disks are configured as working storage, then the DiskIds array is empty.",
    ),
  ),
  'UploadBufferUsedInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of bytes being used in the gateway's upload buffer.",
    ),
  ),
  'UploadBufferAllocatedInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of bytes allocated in the gateway's as upload buffer.",
    ),
  ),
})

export type DescribeUploadBufferOutput = typeof DescribeUploadBufferOutputSchema.infer

export const DescribeUploadBufferInputSchema = type({ GatewayARN: GatewayARNSchema })

export type DescribeUploadBufferInput = typeof DescribeUploadBufferInputSchema.infer

export const VTLDeviceTypeSchema = type('string')

export type VTLDeviceType = typeof VTLDeviceTypeSchema.infer

export const VTLDeviceVendorSchema = type('string')

export type VTLDeviceVendor = typeof VTLDeviceVendorSchema.infer

export const VTLDeviceProductIdentifierSchema = type('string')

export type VTLDeviceProductIdentifier = typeof VTLDeviceProductIdentifierSchema.infer

export const DeviceiSCSIAttributesSchema = type({
  'TargetARN?': type(TargetARNSchema).and(
    type('unknown').describe(
      'Specifies the unique Amazon Resource Name (ARN) that encodes the iSCSI qualified name(iqn) of a tape drive or media changer target.',
    ),
  ),
  'NetworkInterfaceId?': type(NetworkInterfaceIdSchema).and(
    type('unknown').describe('The network interface identifier of the VTL device.'),
  ),
  'NetworkInterfacePort?': type(IntegerSchema).and(
    type('unknown').describe('The port used to communicate with iSCSI VTL device targets.'),
  ),
  'ChapEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether mutual CHAP is enabled for the iSCSI target.'),
  ),
}).describe('Lists iSCSI information about a VTL device.')

export type DeviceiSCSIAttributes = typeof DeviceiSCSIAttributesSchema.infer

export const VTLDeviceSchema = type({
  'VTLDeviceARN?': type(VTLDeviceARNSchema).and(
    type('unknown').describe(
      'Specifies the unique Amazon Resource Name (ARN) of the device (tape drive or media changer).',
    ),
  ),
  'VTLDeviceType?': type(VTLDeviceTypeSchema).and(
    type('unknown').describe('Specifies the type of device that the VTL device emulates.'),
  ),
  'VTLDeviceVendor?': type(VTLDeviceVendorSchema).and(
    type('unknown').describe(
      'Specifies the vendor of the device that the VTL device object emulates.',
    ),
  ),
  'VTLDeviceProductIdentifier?': type(VTLDeviceProductIdentifierSchema).and(
    type('unknown').describe('Specifies the model number of device that the VTL device emulates.'),
  ),
  'DeviceiSCSIAttributes?': type(DeviceiSCSIAttributesSchema).and(
    type('unknown').describe('A list of iSCSI information about a VTL device.'),
  ),
}).describe('Represents a device object associated with a tape gateway.')

export type VTLDevice = typeof VTLDeviceSchema.infer

export const VTLDevicesSchema = type(VTLDeviceSchema).array()

export type VTLDevices = typeof VTLDevicesSchema.infer

export const DescribeVTLDevicesOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'VTLDevices?': type(VTLDevicesSchema).and(
    type('unknown').describe(
      'An array of VTL device objects composed of the Amazon Resource Name (ARN) of the VTL devices.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which the VTL devices that were fetched for description ended. Use the marker in your next request to fetch the next set of VTL devices in the list. If there are no more VTL devices to describe, this field does not appear in the response.',
    ),
  ),
}).describe('DescribeVTLDevicesOutput')

export type DescribeVTLDevicesOutput = typeof DescribeVTLDevicesOutputSchema.infer

export const VTLDeviceARNsSchema = type(VTLDeviceARNSchema).array()

export type VTLDeviceARNs = typeof VTLDeviceARNsSchema.infer

export const DescribeVTLDevicesInputSchema = type({
  GatewayARN: GatewayARNSchema,
  'VTLDeviceARNs?': type(VTLDeviceARNsSchema).and(
    type('unknown').describe(
      '<p>An array of strings, where each string represents the Amazon Resource Name (ARN) of a VTL device.</p> <note> <p>All of the specified VTL devices must be from the same gateway. If no VTL devices are specified, the result will contain all devices on the specified gateway.</p> </note>',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin describing the VTL devices.',
    ),
  ),
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      'Specifies that the number of VTL devices described be limited to the specified number.',
    ),
  ),
}).describe('DescribeVTLDevicesInput')

export type DescribeVTLDevicesInput = typeof DescribeVTLDevicesInputSchema.infer

export const DescribeWorkingStorageOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'DiskIds?': type(DiskIdsSchema).and(
    type('unknown').describe(
      "An array of the gateway's local disk IDs that are configured as working storage. Each local disk ID is specified as a string (minimum length of 1 and maximum length of 300). If no local disks are configured as working storage, then the DiskIds array is empty.",
    ),
  ),
  'WorkingStorageUsedInBytes?': type(LongSchema).and(
    type('unknown').describe(
      'The total working storage in bytes in use by the gateway. If no working storage is configured for the gateway, this field returns 0.',
    ),
  ),
  'WorkingStorageAllocatedInBytes?': type(LongSchema).and(
    type('unknown').describe(
      'The total working storage in bytes allocated for the gateway. If no working storage is configured for the gateway, this field returns 0.',
    ),
  ),
}).describe('A JSON object containing the following fields:')

export type DescribeWorkingStorageOutput = typeof DescribeWorkingStorageOutputSchema.infer

export const DescribeWorkingStorageInputSchema = type({ GatewayARN: GatewayARNSchema }).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway.',
)

export type DescribeWorkingStorageInput = typeof DescribeWorkingStorageInputSchema.infer

export const DetachVolumeOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the volume that was detached.'),
  ),
}).describe('AttachVolumeOutput')

export type DetachVolumeOutput = typeof DetachVolumeOutputSchema.infer

export const DetachVolumeInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume to detach from the gateway.',
    ),
  ),
  'ForceDetach?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to forcibly remove the iSCSI connection of the target volume and detach the volume. The default is <code>false</code>. If this value is set to <code>false</code>, you must manually disconnect the iSCSI connection from the target volume.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
}).describe('AttachVolumeInput')

export type DetachVolumeInput = typeof DetachVolumeInputSchema.infer

export const DisableGatewayOutputSchema = type({
  'GatewayARN?': type(GatewayARNSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) of the disabled gateway.'),
  ),
}).describe('DisableGatewayOutput')

export type DisableGatewayOutput = typeof DisableGatewayOutputSchema.infer

export const DisableGatewayInputSchema = type({ GatewayARN: GatewayARNSchema }).describe(
  'DisableGatewayInput',
)

export type DisableGatewayInput = typeof DisableGatewayInputSchema.infer

export const DisassociateFileSystemOutputSchema = type({
  'FileSystemAssociationARN?': type(FileSystemAssociationARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the deleted file system association.',
    ),
  ),
})

export type DisassociateFileSystemOutput = typeof DisassociateFileSystemOutputSchema.infer

export const DisassociateFileSystemInputSchema = type({
  FileSystemAssociationARN: type(FileSystemAssociationARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the file system association to be deleted.',
    ),
  ),
  'ForceDelete?': type(BooleanSchema).and(
    type('unknown').describe(
      'If this value is set to true, the operation disassociates an Amazon FSx file system immediately. It ends all data uploads to the file system, and the file system association enters the <code>FORCE_DELETING</code> status. If this value is set to false, the Amazon FSx file system does not disassociate until all data is uploaded.',
    ),
  ),
})

export type DisassociateFileSystemInput = typeof DisassociateFileSystemInputSchema.infer

export const JoinDomainOutputSchema = type({
  'GatewayARN?': type(GatewayARNSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Name (ARN) of the gateway that joined the domain.',
    ),
  ),
  'ActiveDirectoryStatus?': type(ActiveDirectoryStatusSchema).and(
    type('unknown').describe(
      "<p>Indicates the status of the gateway as a member of the Active Directory domain.</p> <ul> <li> <p> <code>ACCESS_DENIED</code>: Indicates that the <code>JoinDomain</code> operation failed due to an authentication error.</p> </li> <li> <p> <code>DETACHED</code>: Indicates that gateway is not joined to a domain.</p> </li> <li> <p> <code>JOINED</code>: Indicates that the gateway has successfully joined a domain.</p> </li> <li> <p> <code>JOINING</code>: Indicates that a <code>JoinDomain</code> operation is in progress.</p> </li> <li> <p> <code>NETWORK_ERROR</code>: Indicates that <code>JoinDomain</code> operation failed due to a network or connectivity error.</p> </li> <li> <p> <code>TIMEOUT</code>: Indicates that the <code>JoinDomain</code> operation failed because the operation didn't complete within the allotted time.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code>: Indicates that the <code>JoinDomain</code> operation failed due to another type of error.</p> </li> </ul>",
    ),
  ),
}).describe('JoinDomainOutput')

export type JoinDomainOutput = typeof JoinDomainOutputSchema.infer

export const OrganizationalUnitSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type OrganizationalUnit = typeof OrganizationalUnitSchema.infer

export const HostSchema = type('string')
  .and(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])(:(\d+))?$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Host = typeof HostSchema.infer

export const HostsSchema = type(HostSchema).array()

export type Hosts = typeof HostsSchema.infer

export const TimeoutInSecondsSchema = type('number.integer >= 0 & number.integer <= 3600')

export type TimeoutInSeconds = typeof TimeoutInSecondsSchema.infer

export const JoinDomainInputSchema = type({
  GatewayARN: type(GatewayARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the gateway. Use the <code>ListGateways</code> operation to return a list of gateways for your account and Amazon Web Services Region.',
    ),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain that you want the gateway to join.'),
  ),
  'OrganizationalUnit?': type(OrganizationalUnitSchema).and(
    type('unknown').describe(
      'The organizational unit (OU) is a container in an Active Directory that can hold users, groups, computers, and other OUs and this parameter specifies the OU that the gateway will join within the AD domain.',
    ),
  ),
  'DomainControllers?': type(HostsSchema).and(
    type('unknown').describe(
      'List of IPv4 addresses, NetBIOS names, or host names of your domain server. If you need to specify the port number include it after the colon (“:”). For example, <code>mydc.mydomain.com:389</code>.',
    ),
  ),
  'TimeoutInSeconds?': type(TimeoutInSecondsSchema).and(
    type('unknown').describe(
      'Specifies the time in seconds, in which the <code>JoinDomain</code> operation must complete. The default is 20 seconds.',
    ),
  ),
  UserName: type(DomainUserNameSchema).and(
    type('unknown').describe(
      'Sets the user name of user who has permission to add the gateway to the Active Directory domain. The domain user account should be enabled to join computers to the domain. For example, you can use the domain administrator account or an account with delegated permissions to join computers to the domain.',
    ),
  ),
  Password: type(DomainUserPasswordSchema).and(
    type('unknown').describe(
      'Sets the password of the user who has permission to add the gateway to the Active Directory domain.',
    ),
  ),
}).describe('JoinDomainInput')

export type JoinDomainInput = typeof JoinDomainInputSchema.infer

export const MinimumNumTapesSchema = type('number.integer >= 1 & number.integer <= 10')

export type MinimumNumTapes = typeof MinimumNumTapesSchema.infer

export const AutomaticTapeCreationRuleSchema = type({
  TapeBarcodePrefix: type(TapeBarcodePrefixSchema).and(
    type('unknown').describe(
      '<p>A prefix that you append to the barcode of the virtual tape that you are creating. This prefix makes the barcode unique.</p> <note> <p>The prefix must be 1-4 characters in length and must be one of the uppercase letters from A to Z.</p> </note>',
    ),
  ),
  PoolId: type(PoolIdSchema).and(
    type('unknown').describe(
      'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the Amazon S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
    ),
  ),
  TapeSizeInBytes: type(TapeSizeSchema).and(
    type('unknown').describe('The size, in bytes, of the virtual tape capacity.'),
  ),
  MinimumNumTapes: type(MinimumNumTapesSchema).and(
    type('unknown').describe(
      'The minimum number of available virtual tapes that the gateway maintains at all times. If the number of tapes on the gateway goes below this value, the gateway creates as many new tapes as are needed to have <code>MinimumNumTapes</code> on the gateway. For more information about automatic tape creation, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/GettingStartedCreateTapes.html#CreateTapesAutomatically">Creating Tapes Automatically</a>.',
    ),
  ),
  'Worm?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to indicate that tapes are to be archived as write-once-read-many (WORM). Set to <code>false</code> when WORM is not enabled for tapes.',
    ),
  ),
}).describe(
  'An automatic tape creation policy consists of automatic tape creation rules where each rule defines when and how to create new tapes. For more information about automatic tape creation, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/GettingStartedCreateTapes.html#CreateTapesAutomatically">Creating Tapes Automatically</a>.',
)

export type AutomaticTapeCreationRule = typeof AutomaticTapeCreationRuleSchema.infer

export const AutomaticTapeCreationRulesSchema = type(
  type(AutomaticTapeCreationRuleSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type AutomaticTapeCreationRules = typeof AutomaticTapeCreationRulesSchema.infer

export const AutomaticTapeCreationPolicyInfoSchema = type({
  'AutomaticTapeCreationRules?': type(AutomaticTapeCreationRulesSchema).and(
    type('unknown').describe(
      'An automatic tape creation policy consists of a list of automatic tape creation rules. This returns the rules that determine when and how to automatically create new tapes.',
    ),
  ),
  'GatewayARN?': GatewayARNSchema,
}).describe(
  "Information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
)

export type AutomaticTapeCreationPolicyInfo = typeof AutomaticTapeCreationPolicyInfoSchema.infer

export const AutomaticTapeCreationPolicyInfosSchema = type(
  AutomaticTapeCreationPolicyInfoSchema,
).array()

export type AutomaticTapeCreationPolicyInfos = typeof AutomaticTapeCreationPolicyInfosSchema.infer

export const ListAutomaticTapeCreationPoliciesOutputSchema = type({
  'AutomaticTapeCreationPolicyInfos?': type(AutomaticTapeCreationPolicyInfosSchema).and(
    type('unknown').describe(
      "Gets a listing of information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
    ),
  ),
})

export type ListAutomaticTapeCreationPoliciesOutput =
  typeof ListAutomaticTapeCreationPoliciesOutputSchema.infer

export const ListAutomaticTapeCreationPoliciesInputSchema = type({
  'GatewayARN?': GatewayARNSchema,
})

export type ListAutomaticTapeCreationPoliciesInput =
  typeof ListAutomaticTapeCreationPoliciesInputSchema.infer

export const FileShareTypeSchema = type("'NFS' | 'SMB'").describe('The type of the file share.')

export type FileShareType = typeof FileShareTypeSchema.infer

export const FileShareInfoSchema = type({
  'FileShareType?': FileShareTypeSchema,
  'FileShareARN?': FileShareARNSchema,
  'FileShareId?': FileShareIdSchema,
  'FileShareStatus?': FileShareStatusSchema,
  'GatewayARN?': GatewayARNSchema,
}).describe('Describes a file share. Only supported S3 File Gateway.')

export type FileShareInfo = typeof FileShareInfoSchema.infer

export const FileShareInfoListSchema = type(FileShareInfoSchema).array()

export type FileShareInfoList = typeof FileShareInfoListSchema.infer

export const ListFileSharesOutputSchema = type({
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If the request includes <code>Marker</code>, the response returns that value in this field.',
    ),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If a value is present, there are more file shares to return. In a subsequent request, use <code>NextMarker</code> as the value for <code>Marker</code> to retrieve the next set of file shares.',
    ),
  ),
  'FileShareInfoList?': type(FileShareInfoListSchema).and(
    type('unknown').describe("An array of information about the S3 File Gateway's file shares."),
  ),
}).describe('ListFileShareOutput')

export type ListFileSharesOutput = typeof ListFileSharesOutputSchema.infer

export const ListFileSharesInputSchema = type({
  'GatewayARN?': type(GatewayARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the gateway whose file shares you want to list. If this field is not present, all file shares under your account are listed.',
    ),
  ),
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      'The maximum number of file shares to return in the response. The value must be an integer with a value greater than zero. Optional.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'Opaque pagination token returned from a previous ListFileShares operation. If present, <code>Marker</code> specifies where to continue the list from after a previous call to ListFileShares. Optional.',
    ),
  ),
}).describe('ListFileShareInput')

export type ListFileSharesInput = typeof ListFileSharesInputSchema.infer

export const FileSystemAssociationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type FileSystemAssociationId = typeof FileSystemAssociationIdSchema.infer

export const FileSystemAssociationSummarySchema = type({
  'FileSystemAssociationId?': type(FileSystemAssociationIdSchema).and(
    type('unknown').describe('The ID of the file system association.'),
  ),
  'FileSystemAssociationARN?': type(FileSystemAssociationARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the file system association.'),
  ),
  'FileSystemAssociationStatus?': type(FileSystemAssociationStatusSchema).and(
    type('unknown').describe(
      'The status of the file share. Valid Values: <code>AVAILABLE</code> | <code>CREATING</code> | <code>DELETING</code> | <code>FORCE_DELETING</code> | <code>UPDATING</code> | <code>ERROR</code> ',
    ),
  ),
  'GatewayARN?': GatewayARNSchema,
}).describe(
  'Gets the summary returned by <code>ListFileSystemAssociation</code>, which is a summary of a created file system association.',
)

export type FileSystemAssociationSummary = typeof FileSystemAssociationSummarySchema.infer

export const FileSystemAssociationSummaryListSchema = type(
  FileSystemAssociationSummarySchema,
).array()

export type FileSystemAssociationSummaryList = typeof FileSystemAssociationSummaryListSchema.infer

export const ListFileSystemAssociationsOutputSchema = type({
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If the request includes <code>Marker</code>, the response returns that value in this field.',
    ),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If a value is present, there are more file system associations to return. In a subsequent request, use <code>NextMarker</code> as the value for <code>Marker</code> to retrieve the next set of file system associations.',
    ),
  ),
  'FileSystemAssociationSummaryList?': type(FileSystemAssociationSummaryListSchema).and(
    type('unknown').describe(
      "An array of information about the Amazon FSx gateway's file system associations.",
    ),
  ),
})

export type ListFileSystemAssociationsOutput = typeof ListFileSystemAssociationsOutputSchema.infer

export const ListFileSystemAssociationsInputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      'The maximum number of file system associations to return in the response. If present, <code>Limit</code> must be an integer with a value greater than zero. Optional.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'Opaque pagination token returned from a previous <code>ListFileSystemAssociations</code> operation. If present, <code>Marker</code> specifies where to continue the list from after a previous call to <code>ListFileSystemAssociations</code>. Optional.',
    ),
  ),
})

export type ListFileSystemAssociationsInput = typeof ListFileSystemAssociationsInputSchema.infer

export const GatewayOperationalStateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type GatewayOperationalState = typeof GatewayOperationalStateSchema.infer

export const GatewayInfoSchema = type({
  'GatewayId?': type(GatewayIdSchema).and(
    type('unknown').describe(
      'The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.',
    ),
  ),
  'GatewayARN?': type(GatewayARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
    ),
  ),
  'GatewayType?': type(GatewayTypeSchema).and(type('unknown').describe('The type of the gateway.')),
  'GatewayOperationalState?': type(GatewayOperationalStateSchema).and(
    type('unknown').describe(
      '<p>The state of the gateway.</p> <p>Valid Values: <code>DISABLED</code> | <code>ACTIVE</code> </p>',
    ),
  ),
  'GatewayName?': type(StringSchema).and(type('unknown').describe('The name of the gateway.')),
  'Ec2InstanceId?': type(Ec2InstanceIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon EC2 instance that was used to launch the gateway.',
    ),
  ),
  'Ec2InstanceRegion?': type(Ec2InstanceRegionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where the Amazon EC2 instance is located.',
    ),
  ),
  'HostEnvironment?': type(HostEnvironmentSchema).and(
    type('unknown').describe(
      'The type of hardware or software platform on which the gateway is running.',
    ),
  ),
  'HostEnvironmentId?': type(HostEnvironmentIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the specific instance of the host platform running the gateway. This value is only available for certain host environments, and its format depends on the host environment type.',
    ),
  ),
}).describe('Describes a gateway object.')

export type GatewayInfo = typeof GatewayInfoSchema.infer

export const GatewaysSchema = type(GatewayInfoSchema).array()

export type Gateways = typeof GatewaysSchema.infer

export const ListGatewaysOutputSchema = type({
  'Gateways?': type(GatewaysSchema).and(
    type('unknown').describe('An array of <a>GatewayInfo</a> objects.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'Use the marker in your next request to fetch the next set of gateways in the list. If there are no more gateways to list, this field does not appear in the response.',
    ),
  ),
})

export type ListGatewaysOutput = typeof ListGatewaysOutputSchema.infer

export const ListGatewaysInputSchema = type({
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin the returned list of gateways.',
    ),
  ),
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      'Specifies that the list of gateways returned be limited to the specified number of items.',
    ),
  ),
}).describe(
  '<p>A JSON object containing zero or more of the following fields:</p> <ul> <li> <p> <a>ListGatewaysInput$Limit</a> </p> </li> <li> <p> <a>ListGatewaysInput$Marker</a> </p> </li> </ul>',
)

export type ListGatewaysInput = typeof ListGatewaysInputSchema.infer

export const DiskAllocationTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>One of the <code>DiskAllocationType</code> enumeration values that identifies how a local disk is used.</p> <p>Valid Values: <code>UPLOAD_BUFFER</code> | <code>CACHE_STORAGE</code> </p>',
  )

export type DiskAllocationType = typeof DiskAllocationTypeSchema.infer

export const DiskAttributeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DiskAttribute = typeof DiskAttributeSchema.infer

export const DiskAttributeListSchema = type(type(DiskAttributeSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .describe('A list of values that represents attributes of a local disk.')

export type DiskAttributeList = typeof DiskAttributeListSchema.infer

export const DiskSchema = type({
  'DiskId?': type(DiskIdSchema).and(
    type('unknown').describe(
      'The unique device ID or other distinguishing data that identifies a local disk.',
    ),
  ),
  'DiskPath?': type(StringSchema).and(
    type('unknown').describe('The path of a local disk in the gateway virtual machine (VM).'),
  ),
  'DiskNode?': type(StringSchema).and(
    type('unknown').describe(
      'The device node of a local disk as assigned by the virtualization environment.',
    ),
  ),
  'DiskStatus?': type(StringSchema).and(
    type('unknown').describe('A value that represents the status of a local disk.'),
  ),
  'DiskSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The local disk size in bytes.'),
  ),
  'DiskAllocationType?': DiskAllocationTypeSchema,
  'DiskAllocationResource?': type(StringSchema).and(
    type('unknown').describe(
      'The iSCSI qualified name (IQN) that is defined for a disk. This field is not included in the response if the local disk is not defined as an iSCSI target. The format of this field is <i>targetIqn::LUNNumber::region-volumeId</i>.',
    ),
  ),
  'DiskAttributeList?': DiskAttributeListSchema,
}).describe("Represents a gateway's local disk.")

export type Disk = typeof DiskSchema.infer

export const DisksSchema = type(DiskSchema).array()

export type Disks = typeof DisksSchema.infer

export const ListLocalDisksOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'Disks?': type(DisksSchema).and(
    type('unknown').describe(
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListLocalDisksOutput$Disks</a> </p> </li> </ul>',
    ),
  ),
})

export type ListLocalDisksOutput = typeof ListLocalDisksOutputSchema.infer

export const ListLocalDisksInputSchema = type({ GatewayARN: GatewayARNSchema }).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway.',
)

export type ListLocalDisksInput = typeof ListLocalDisksInputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to stop returning the list of tags.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('An array that contains the tags for the specified resource.'),
  ),
}).describe('ListTagsForResourceOutput')

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const ListTagsForResourceInputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin returning the list of tags.',
    ),
  ),
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      'Specifies that the list of tags returned be limited to the specified number of items.',
    ),
  ),
}).describe('ListTagsForResourceInput')

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const PoolStatusSchema = type("'ACTIVE' | 'DELETED'")

export type PoolStatus = typeof PoolStatusSchema.infer

export const PoolInfoSchema = type({
  'PoolARN?': type(PoolARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the custom tape pool. Use the <a>ListTapePools</a> operation to return a list of custom tape pools for your account and Amazon Web Services Region.',
    ),
  ),
  'PoolName?': type(PoolNameSchema).and(
    type('unknown').describe(
      "The name of the custom tape pool. <code>PoolName</code> can use all ASCII characters, except '/' and '\\'.",
    ),
  ),
  'StorageClass?': type(TapeStorageClassSchema).and(
    type('unknown').describe(
      'The storage class that is associated with the custom pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
    ),
  ),
  'RetentionLockType?': type(RetentionLockTypeSchema).and(
    type('unknown').describe(
      'Tape retention lock type, which can be configured in two modes. When configured in governance mode, Amazon Web Services accounts with specific IAM permissions are authorized to remove the tape retention lock from archived virtual tapes. When configured in compliance mode, the tape retention lock cannot be removed by any user, including the root Amazon Web Services account.',
    ),
  ),
  'RetentionLockTimeInDays?': type(RetentionLockTimeInDaysSchema).and(
    type('unknown').describe(
      'Tape retention lock time is set in days. Tape retention lock can be enabled for up to 100 years (36,500 days).',
    ),
  ),
  'PoolStatus?': type(PoolStatusSchema).and(
    type('unknown').describe(
      'Status of the custom tape pool. Pool can be <code>ACTIVE</code> or <code>DELETED</code>.',
    ),
  ),
}).describe('Describes a custom tape pool.')

export type PoolInfo = typeof PoolInfoSchema.infer

export const PoolInfosSchema = type(PoolInfoSchema).array()

export type PoolInfos = typeof PoolInfosSchema.infer

export const ListTapePoolsOutputSchema = type({
  'PoolInfos?': type(PoolInfosSchema).and(
    type('unknown').describe(
      'An array of <code>PoolInfo</code> objects, where each object describes a single custom tape pool. If there are no custom tape pools, the <code>PoolInfos</code> is an empty array. ',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'A string that indicates the position at which to begin the returned list of tape pools. Use the marker in your next request to continue pagination of tape pools. If there are no more tape pools to list, this element does not appear in the response body. ',
    ),
  ),
})

export type ListTapePoolsOutput = typeof ListTapePoolsOutputSchema.infer

export const PoolARNsSchema = type(PoolARNSchema).array()

export type PoolARNs = typeof PoolARNsSchema.infer

export const ListTapePoolsInputSchema = type({
  'PoolARNs?': type(PoolARNsSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of each of the custom tape pools you want to list. If you don't specify a custom tape pool ARN, the response lists all custom tape pools. ",
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'A string that indicates the position at which to begin the returned list of tape pools.',
    ),
  ),
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      'An optional number limit for the tape pools in the list returned by this call.',
    ),
  ),
})

export type ListTapePoolsInput = typeof ListTapePoolsInputSchema.infer

export const TapeInfoSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a virtual tape.'),
  ),
  'TapeBarcode?': type(TapeBarcodeSchema).and(
    type('unknown').describe('The barcode that identifies a specific virtual tape.'),
  ),
  'TapeSizeInBytes?': type(TapeSizeSchema).and(
    type('unknown').describe('The size, in bytes, of a virtual tape.'),
  ),
  'TapeStatus?': type(TapeStatusSchema).and(type('unknown').describe('The status of the tape.')),
  'GatewayARN?': type(GatewayARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
    ),
  ),
  'PoolId?': type(PoolIdSchema).and(
    type('unknown').describe(
      'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
    ),
  ),
  'RetentionStartDate?': type(TimeSchema).and(
    type('unknown').describe('The date that the tape became subject to tape retention lock.'),
  ),
  'PoolEntryDate?': type(TimeSchema).and(
    type('unknown').describe(
      'The date that the tape entered the custom tape pool with tape retention lock enabled.',
    ),
  ),
}).describe('Describes a virtual tape.')

export type TapeInfo = typeof TapeInfoSchema.infer

export const TapeInfosSchema = type(TapeInfoSchema)
  .array()
  .describe(
    'An array of <a>TapeInfo</a> objects, where each object describes a single tape. If there are no tapes in the tape library or VTS, then the <code>TapeInfos</code> is an empty array.',
  )

export type TapeInfos = typeof TapeInfosSchema.infer

export const ListTapesOutputSchema = type({
  'TapeInfos?': TapeInfosSchema,
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'A string that indicates the position at which to begin returning the next list of tapes. Use the marker in your next request to continue pagination of tapes. If there are no more tapes to list, this element does not appear in the response body.',
    ),
  ),
}).describe(
  '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListTapesOutput$Marker</a> </p> </li> <li> <p> <a>ListTapesOutput$VolumeInfos</a> </p> </li> </ul>',
)

export type ListTapesOutput = typeof ListTapesOutputSchema.infer

export const ListTapesInputSchema = type({
  'TapeARNs?': TapeARNsSchema,
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'A string that indicates the position at which to begin the returned list of tapes.',
    ),
  ),
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      'An optional number limit for the tapes in the list returned by this call.',
    ),
  ),
}).describe(
  '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListTapesInput$Limit</a> </p> </li> <li> <p> <a>ListTapesInput$Marker</a> </p> </li> <li> <p> <a>ListTapesInput$TapeARNs</a> </p> </li> </ul>',
)

export type ListTapesInput = typeof ListTapesInputSchema.infer

export const InitiatorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type Initiator = typeof InitiatorSchema.infer

export const InitiatorsSchema = type(InitiatorSchema).array()

export type Initiators = typeof InitiatorsSchema.infer

export const ListVolumeInitiatorsOutputSchema = type({
  'Initiators?': type(InitiatorsSchema).and(
    type('unknown').describe(
      'The host names and port numbers of all iSCSI initiators that are connected to the gateway.',
    ),
  ),
}).describe('ListVolumeInitiatorsOutput')

export type ListVolumeInitiatorsOutput = typeof ListVolumeInitiatorsOutputSchema.infer

export const ListVolumeInitiatorsInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes for the gateway.',
    ),
  ),
}).describe('ListVolumeInitiatorsInput')

export type ListVolumeInitiatorsInput = typeof ListVolumeInitiatorsInputSchema.infer

export const VolumeRecoveryPointInfoSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the volume target.'),
  ),
  'VolumeSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size of the volume in bytes.'),
  ),
  'VolumeUsageInBytes?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The size of the data stored on the volume in bytes.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> </note>',
    ),
  ),
  'VolumeRecoveryPointTime?': type(StringSchema).and(
    type('unknown').describe('The time the recovery point was taken.'),
  ),
}).describe('Describes a storage volume recovery point object.')

export type VolumeRecoveryPointInfo = typeof VolumeRecoveryPointInfoSchema.infer

export const VolumeRecoveryPointInfosSchema = type(VolumeRecoveryPointInfoSchema).array()

export type VolumeRecoveryPointInfos = typeof VolumeRecoveryPointInfosSchema.infer

export const ListVolumeRecoveryPointsOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'VolumeRecoveryPointInfos?': type(VolumeRecoveryPointInfosSchema).and(
    type('unknown').describe('An array of <a>VolumeRecoveryPointInfo</a> objects.'),
  ),
})

export type ListVolumeRecoveryPointsOutput = typeof ListVolumeRecoveryPointsOutputSchema.infer

export const ListVolumeRecoveryPointsInputSchema = type({ GatewayARN: GatewayARNSchema })

export type ListVolumeRecoveryPointsInput = typeof ListVolumeRecoveryPointsInputSchema.infer

export const VolumeInfoSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the storage volume. For example, the following is a valid ARN:</p> <p> <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB</code> </p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
    ),
  ),
  'VolumeId?': type(VolumeIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier assigned to the volume. This ID becomes part of the volume Amazon Resource Name (ARN), which you use as input for other operations.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
    ),
  ),
  'GatewayARN?': GatewayARNSchema,
  'GatewayId?': type(GatewayIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
    ),
  ),
  'VolumeType?': type(VolumeTypeSchema).and(
    type('unknown').describe(
      'One of the VolumeType enumeration values describing the type of the volume.',
    ),
  ),
  'VolumeSizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The size of the volume in bytes.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
    ),
  ),
  'VolumeAttachmentStatus?': type(VolumeAttachmentStatusSchema).and(
    type('unknown').describe(
      'One of the VolumeStatus values that indicates the state of the storage volume.',
    ),
  ),
}).describe('Describes a storage volume object.')

export type VolumeInfo = typeof VolumeInfoSchema.infer

export const VolumeInfosSchema = type(VolumeInfoSchema).array()

export type VolumeInfos = typeof VolumeInfosSchema.infer

export const ListVolumesOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'Use the marker in your next request to continue pagination of iSCSI volumes. If there are no more volumes to list, this field does not appear in the response body.',
    ),
  ),
  'VolumeInfos?': type(VolumeInfosSchema).and(
    type('unknown').describe(
      'An array of <a>VolumeInfo</a> objects, where each object describes an iSCSI volume. If no volumes are defined for the gateway, then <code>VolumeInfos</code> is an empty array "[]".',
    ),
  ),
}).describe(
  '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListVolumesOutput$Marker</a> </p> </li> <li> <p> <a>ListVolumesOutput$VolumeInfos</a> </p> </li> </ul>',
)

export type ListVolumesOutput = typeof ListVolumesOutputSchema.infer

export const ListVolumesInputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'A string that indicates the position at which to begin the returned list of volumes. Obtain the marker from the response of a previous List iSCSI Volumes request.',
    ),
  ),
  'Limit?': type(PositiveIntObjectSchema).and(
    type('unknown').describe(
      'Specifies that the list of volumes returned be limited to the specified number of items.',
    ),
  ),
}).describe(
  '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListVolumesInput$Limit</a> </p> </li> <li> <p> <a>ListVolumesInput$Marker</a> </p> </li> </ul>',
)

export type ListVolumesInput = typeof ListVolumesInputSchema.infer

export const NotificationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    'The randomly generated ID of the notification that was sent. This ID is in UUID format.',
  )

export type NotificationId = typeof NotificationIdSchema.infer

export const NotifyWhenUploadedOutputSchema = type({
  'FileShareARN?': FileShareARNSchema,
  'NotificationId?': NotificationIdSchema,
})

export type NotifyWhenUploadedOutput = typeof NotifyWhenUploadedOutputSchema.infer

export const NotifyWhenUploadedInputSchema = type({ FileShareARN: FileShareARNSchema })

export type NotifyWhenUploadedInput = typeof NotifyWhenUploadedInputSchema.infer

export const RefreshCacheOutputSchema = type({
  'FileShareARN?': FileShareARNSchema,
  'NotificationId?': NotificationIdSchema,
}).describe('RefreshCacheOutput')

export type RefreshCacheOutput = typeof RefreshCacheOutputSchema.infer

export const FolderSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Folder = typeof FolderSchema.infer

export const FolderListSchema = type(type(FolderSchema).array()).and(type('1 <= unknown[] <= 50'))

export type FolderList = typeof FolderListSchema.infer

export const RefreshCacheInputSchema = type({
  FileShareARN: type(FileShareARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the file share you want to refresh.',
    ),
  ),
  'FolderList?': type(FolderListSchema).and(
    type('unknown').describe(
      'A comma-separated list of the paths of folders to refresh in the cache. The default is [<code>"/"</code>]. The default refreshes objects and folders at the root of the Amazon S3 bucket. If <code>Recursive</code> is set to <code>true</code>, the entire S3 bucket that the file share has access to is refreshed.',
    ),
  ),
  'Recursive?': type(Boolean2Schema).and(
    type('unknown').describe(
      "<p>A value that specifies whether to recursively refresh folders in the cache. The refresh includes folders that were in the cache the last time the gateway listed the folder's contents. If this value set to <code>true</code>, each folder that is listed in <code>FolderList</code> is recursively updated. Otherwise, subfolders listed in <code>FolderList</code> are not refreshed. Only objects that are in folders listed directly under <code>FolderList</code> are found and used for the update. The default is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
    ),
  ),
}).describe('RefreshCacheInput')

export type RefreshCacheInput = typeof RefreshCacheInputSchema.infer

export const RemoveTagsFromResourceOutputSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that the tags were removed from.',
    ),
  ),
}).describe('RemoveTagsFromResourceOutput')

export type RemoveTagsFromResourceOutput = typeof RemoveTagsFromResourceOutputSchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const RemoveTagsFromResourceInputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource you want to remove the tags from.',
    ),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe(
      'The keys of the tags you want to remove from the specified resource. A tag is composed of a key-value pair.',
    ),
  ),
}).describe('RemoveTagsFromResourceInput')

export type RemoveTagsFromResourceInput = typeof RemoveTagsFromResourceInputSchema.infer

export const ResetCacheOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })

export type ResetCacheOutput = typeof ResetCacheOutputSchema.infer

export const ResetCacheInputSchema = type({ GatewayARN: GatewayARNSchema })

export type ResetCacheInput = typeof ResetCacheInputSchema.infer

export const RetrieveTapeArchiveOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the retrieved virtual tape.'),
  ),
}).describe('RetrieveTapeArchiveOutput')

export type RetrieveTapeArchiveOutput = typeof RetrieveTapeArchiveOutputSchema.infer

export const RetrieveTapeArchiveInputSchema = type({
  TapeARN: type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape you want to retrieve from the virtual tape shelf (VTS).',
    ),
  ),
  GatewayARN: type(GatewayARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the gateway you want to retrieve the virtual tape to. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.</p> <p>You retrieve archived virtual tapes to only one gateway and the gateway must be a tape gateway.</p>',
    ),
  ),
}).describe('RetrieveTapeArchiveInput')

export type RetrieveTapeArchiveInput = typeof RetrieveTapeArchiveInputSchema.infer

export const RetrieveTapeRecoveryPointOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape for which the recovery point was retrieved.',
    ),
  ),
}).describe('RetrieveTapeRecoveryPointOutput')

export type RetrieveTapeRecoveryPointOutput = typeof RetrieveTapeRecoveryPointOutputSchema.infer

export const RetrieveTapeRecoveryPointInputSchema = type({
  TapeARN: type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape for which you want to retrieve the recovery point.',
    ),
  ),
  GatewayARN: GatewayARNSchema,
}).describe('RetrieveTapeRecoveryPointInput')

export type RetrieveTapeRecoveryPointInput = typeof RetrieveTapeRecoveryPointInputSchema.infer

export const SetLocalConsolePasswordOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })

export type SetLocalConsolePasswordOutput = typeof SetLocalConsolePasswordOutputSchema.infer

export const LocalConsolePasswordSchema = type('string')
  .and(/^[ -~]+$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LocalConsolePassword = typeof LocalConsolePasswordSchema.infer

export const SetLocalConsolePasswordInputSchema = type({
  GatewayARN: GatewayARNSchema,
  LocalConsolePassword: type(LocalConsolePasswordSchema).and(
    type('unknown').describe('The password you want to set for your VM local console.'),
  ),
}).describe('SetLocalConsolePasswordInput')

export type SetLocalConsolePasswordInput = typeof SetLocalConsolePasswordInputSchema.infer

export const SetSMBGuestPasswordOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })

export type SetSMBGuestPasswordOutput = typeof SetSMBGuestPasswordOutputSchema.infer

export const SMBGuestPasswordSchema = type('string')
  .and(/^[ -~]+$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type SMBGuestPassword = typeof SMBGuestPasswordSchema.infer

export const SetSMBGuestPasswordInputSchema = type({
  GatewayARN: type(GatewayARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the S3 File Gateway the SMB file share is associated with.',
    ),
  ),
  Password: type(SMBGuestPasswordSchema).and(
    type('unknown').describe('The password that you want to set for your SMB server.'),
  ),
}).describe('SetSMBGuestPasswordInput')

export type SetSMBGuestPasswordInput = typeof SetSMBGuestPasswordInputSchema.infer

export const ShutdownGatewayOutputSchema = type({ 'GatewayARN?': GatewayARNSchema }).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was shut down.',
)

export type ShutdownGatewayOutput = typeof ShutdownGatewayOutputSchema.infer

export const ShutdownGatewayInputSchema = type({ GatewayARN: GatewayARNSchema }).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway to shut down.',
)

export type ShutdownGatewayInput = typeof ShutdownGatewayInputSchema.infer

export const StartAvailabilityMonitorTestOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })

export type StartAvailabilityMonitorTestOutput =
  typeof StartAvailabilityMonitorTestOutputSchema.infer

export const StartAvailabilityMonitorTestInputSchema = type({ GatewayARN: GatewayARNSchema })

export type StartAvailabilityMonitorTestInput = typeof StartAvailabilityMonitorTestInputSchema.infer

export const StartGatewayOutputSchema = type({ 'GatewayARN?': GatewayARNSchema }).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was restarted.',
)

export type StartGatewayOutput = typeof StartGatewayOutputSchema.infer

export const StartGatewayInputSchema = type({ GatewayARN: GatewayARNSchema }).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway to start.',
)

export type StartGatewayInput = typeof StartGatewayInputSchema.infer

export const UpdateAutomaticTapeCreationPolicyOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
})

export type UpdateAutomaticTapeCreationPolicyOutput =
  typeof UpdateAutomaticTapeCreationPolicyOutputSchema.infer

export const UpdateAutomaticTapeCreationPolicyInputSchema = type({
  AutomaticTapeCreationRules: type(AutomaticTapeCreationRulesSchema).and(
    type('unknown').describe(
      'An automatic tape creation policy consists of a list of automatic tape creation rules. The rules determine when and how to automatically create new tapes.',
    ),
  ),
  GatewayARN: GatewayARNSchema,
})

export type UpdateAutomaticTapeCreationPolicyInput =
  typeof UpdateAutomaticTapeCreationPolicyInputSchema.infer

export const UpdateBandwidthRateLimitOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose throttle information was updated.',
)

export type UpdateBandwidthRateLimitOutput = typeof UpdateBandwidthRateLimitOutputSchema.infer

export const UpdateBandwidthRateLimitInputSchema = type({
  GatewayARN: GatewayARNSchema,
  'AverageUploadRateLimitInBitsPerSec?': type(BandwidthUploadRateLimitSchema).and(
    type('unknown').describe('The average upload bandwidth rate limit in bits per second.'),
  ),
  'AverageDownloadRateLimitInBitsPerSec?': type(BandwidthDownloadRateLimitSchema).and(
    type('unknown').describe('The average download bandwidth rate limit in bits per second.'),
  ),
}).describe(
  '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageDownloadRateLimitInBitsPerSec</a> </p> </li> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageUploadRateLimitInBitsPerSec</a> </p> </li> </ul>',
)

export type UpdateBandwidthRateLimitInput = typeof UpdateBandwidthRateLimitInputSchema.infer

export const UpdateBandwidthRateLimitScheduleOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
})

export type UpdateBandwidthRateLimitScheduleOutput =
  typeof UpdateBandwidthRateLimitScheduleOutputSchema.infer

export const UpdateBandwidthRateLimitScheduleInputSchema = type({
  GatewayARN: GatewayARNSchema,
  BandwidthRateLimitIntervals: type(BandwidthRateLimitIntervalsSchema).and(
    type('unknown').describe(
      ' An array containing bandwidth rate limit schedule intervals for a gateway. When no bandwidth rate limit intervals have been scheduled, the array is empty. ',
    ),
  ),
})

export type UpdateBandwidthRateLimitScheduleInput =
  typeof UpdateBandwidthRateLimitScheduleInputSchema.infer

export const UpdateChapCredentialsOutputSchema = type({
  'TargetARN?': type(TargetARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the target. This is the same target specified in the request.',
    ),
  ),
  'InitiatorName?': type(IqnNameSchema).and(
    type('unknown').describe(
      'The iSCSI initiator that connects to the target. This is the same initiator name specified in the request.',
    ),
  ),
}).describe('A JSON object containing the following fields:')

export type UpdateChapCredentialsOutput = typeof UpdateChapCredentialsOutputSchema.infer

export const UpdateChapCredentialsInputSchema = type({
  TargetARN: type(TargetARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return the TargetARN for specified VolumeARN.',
    ),
  ),
  SecretToAuthenticateInitiator: type(ChapSecretSchema).and(
    type('unknown').describe(
      '<p>The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.</p> <note> <p>The secret key must be between 12 and 16 bytes when encoded in UTF-8.</p> </note>',
    ),
  ),
  InitiatorName: type(IqnNameSchema).and(
    type('unknown').describe('The iSCSI initiator that connects to the target.'),
  ),
  'SecretToAuthenticateTarget?': type(ChapSecretSchema).and(
    type('unknown').describe(
      '<p>The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g. Windows client).</p> <p>Byte constraints: Minimum bytes of 12. Maximum bytes of 16.</p> <note> <p>The secret key must be between 12 and 16 bytes when encoded in UTF-8.</p> </note>',
    ),
  ),
}).describe(
  '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateInitiator</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateTarget</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
)

export type UpdateChapCredentialsInput = typeof UpdateChapCredentialsInputSchema.infer

export const UpdateFileSystemAssociationOutputSchema = type({
  'FileSystemAssociationARN?': type(FileSystemAssociationARNSchema).and(
    type('unknown').describe('The ARN of the updated file system association.'),
  ),
})

export type UpdateFileSystemAssociationOutput = typeof UpdateFileSystemAssociationOutputSchema.infer

export const UpdateFileSystemAssociationInputSchema = type({
  FileSystemAssociationARN: type(FileSystemAssociationARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the file system association that you want to update.',
    ),
  ),
  'UserName?': type(DomainUserNameSchema).and(
    type('unknown').describe(
      'The user name of the user credential that has permission to access the root share D$ of the Amazon FSx file system. The user account must belong to the Amazon FSx delegated admin user group.',
    ),
  ),
  'Password?': type(DomainUserPasswordSchema).and(
    type('unknown').describe('The password of the user credential.'),
  ),
  'AuditDestinationARN?': type(AuditDestinationARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the storage used for the audit logs.',
    ),
  ),
  'CacheAttributes?': CacheAttributesSchema,
})

export type UpdateFileSystemAssociationInput = typeof UpdateFileSystemAssociationInputSchema.infer

export const UpdateGatewayInformationOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'GatewayName?': type(StringSchema).and(
    type('unknown').describe('The name you configured for your gateway.'),
  ),
}).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
)

export type UpdateGatewayInformationOutput = typeof UpdateGatewayInformationOutputSchema.infer

export const UpdateGatewayInformationInputSchema = type({
  GatewayARN: GatewayARNSchema,
  'GatewayName?': GatewayNameSchema,
  'GatewayTimezone?': type(GatewayTimezoneSchema).and(
    type('unknown').describe('A value that indicates the time zone of the gateway.'),
  ),
  'CloudWatchLogGroupARN?': type(CloudWatchLogGroupARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that you want to use to monitor and log events in the gateway.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html">What is Amazon CloudWatch Logs?</a> </p>',
    ),
  ),
  'GatewayCapacity?': type(GatewayCapacitySchema).and(
    type('unknown').describe("Specifies the size of the gateway's metadata cache."),
  ),
})

export type UpdateGatewayInformationInput = typeof UpdateGatewayInformationInputSchema.infer

export const UpdateGatewaySoftwareNowOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
)

export type UpdateGatewaySoftwareNowOutput = typeof UpdateGatewaySoftwareNowOutputSchema.infer

export const UpdateGatewaySoftwareNowInputSchema = type({ GatewayARN: GatewayARNSchema }).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway to update.',
)

export type UpdateGatewaySoftwareNowInput = typeof UpdateGatewaySoftwareNowInputSchema.infer

export const UpdateMaintenanceStartTimeOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose maintenance start time is updated.',
)

export type UpdateMaintenanceStartTimeOutput = typeof UpdateMaintenanceStartTimeOutputSchema.infer

export const UpdateMaintenanceStartTimeInputSchema = type({
  GatewayARN: GatewayARNSchema,
  HourOfDay: type(HourOfDaySchema).and(
    type('unknown').describe(
      'The hour component of the maintenance start time represented as <i>hh</i>, where <i>hh</i> is the hour (00 to 23). The hour of the day is in the time zone of the gateway.',
    ),
  ),
  MinuteOfHour: type(MinuteOfHourSchema).and(
    type('unknown').describe(
      'The minute component of the maintenance start time represented as <i>mm</i>, where <i>mm</i> is the minute (00 to 59). The minute of the hour is in the time zone of the gateway.',
    ),
  ),
  'DayOfWeek?': type(DayOfWeekSchema).and(
    type('unknown').describe(
      'The day of the week component of the maintenance start time week represented as an ordinal number from 0 to 6, where 0 represents Sunday and 6 Saturday.',
    ),
  ),
  'DayOfMonth?': type(DayOfMonthSchema).and(
    type('unknown').describe(
      'The day of the month component of the maintenance start time represented as an ordinal number from 1 to 28, where 1 represents the first day of the month and 28 represents the last day of the month.',
    ),
  ),
}).describe(
  '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfMonth</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfWeek</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$HourOfDay</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$MinuteOfHour</a> </p> </li> </ul>',
)

export type UpdateMaintenanceStartTimeInput = typeof UpdateMaintenanceStartTimeInputSchema.infer

export const UpdateNFSFileShareOutputSchema = type({
  'FileShareARN?': type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the updated file share.'),
  ),
}).describe('UpdateNFSFileShareOutput')

export type UpdateNFSFileShareOutput = typeof UpdateNFSFileShareOutputSchema.infer

export const UpdateNFSFileShareInputSchema = type({
  FileShareARN: type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the file share to be updated.'),
  ),
  'KMSEncrypted?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
    ),
  ),
  'NFSFileShareDefaults?': type(NFSFileShareDefaultsSchema).and(
    type('unknown').describe('The default values for the file share. Optional.'),
  ),
  'DefaultStorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
    ),
  ),
  'ObjectACL?': type(ObjectACLSchema).and(
    type('unknown').describe(
      'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
    ),
  ),
  'ClientList?': type(FileShareClientListSchema).and(
    type('unknown').describe(
      'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
    ),
  ),
  'Squash?': type(SquashSchema).and(
    type('unknown').describe(
      '<p>The user mapped to anonymous user.</p> <p>Valid values are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
    ),
  ),
  'ReadOnly?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'GuessMIMETypeEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'RequesterPays?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'FileShareName?': type(FileShareNameSchema).and(
    type('unknown').describe(
      '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
    ),
  ),
  'CacheAttributes?': type(CacheAttributesSchema).and(
    type('unknown').describe('Specifies refresh cache information for the file share.'),
  ),
  'NotificationPolicy?': type(NotificationPolicySchema).and(
    type('unknown').describe(
      '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
    ),
  ),
  'AuditDestinationARN?': type(AuditDestinationARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
  ),
}).describe('UpdateNFSFileShareInput')

export type UpdateNFSFileShareInput = typeof UpdateNFSFileShareInputSchema.infer

export const UpdateSMBFileShareOutputSchema = type({
  'FileShareARN?': type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the updated SMB file share.'),
  ),
}).describe('UpdateSMBFileShareOutput')

export type UpdateSMBFileShareOutput = typeof UpdateSMBFileShareOutputSchema.infer

export const UpdateSMBFileShareInputSchema = type({
  FileShareARN: type(FileShareARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the SMB file share that you want to update.',
    ),
  ),
  'KMSEncrypted?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
    ),
  ),
  'DefaultStorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
    ),
  ),
  'ObjectACL?': type(ObjectACLSchema).and(
    type('unknown').describe(
      'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
    ),
  ),
  'ReadOnly?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'GuessMIMETypeEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'RequesterPays?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'SMBACLEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Set this value to <code>true</code> to enable access control list (ACL) on the SMB file share. Set it to <code>false</code> to map file and directory permissions to the POSIX permissions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'AccessBasedEnumeration?': type(Boolean2Schema).and(
    type('unknown').describe(
      'The files and folders on this share will only be visible to users with read access.',
    ),
  ),
  'AdminUserList?': type(UserListSchema).and(
    type('unknown').describe(
      'A list of users or groups in the Active Directory that have administrator rights to the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
    ),
  ),
  'ValidUserList?': type(UserListSchema).and(
    type('unknown').describe(
      'A list of users or groups in the Active Directory that are allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
    ),
  ),
  'InvalidUserList?': type(UserListSchema).and(
    type('unknown').describe(
      'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
    ),
  ),
  'AuditDestinationARN?': type(AuditDestinationARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the storage used for audit logs.'),
  ),
  'CaseSensitivity?': type(CaseSensitivitySchema).and(
    type('unknown').describe(
      'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
    ),
  ),
  'FileShareName?': type(FileShareNameSchema).and(
    type('unknown').describe(
      '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
    ),
  ),
  'CacheAttributes?': type(CacheAttributesSchema).and(
    type('unknown').describe('Specifies refresh cache information for the file share.'),
  ),
  'NotificationPolicy?': type(NotificationPolicySchema).and(
    type('unknown').describe(
      '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
    ),
  ),
  'OplocksEnabled?': type(Boolean2Schema).and(
    type('unknown').describe(
      '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
}).describe('UpdateSMBFileShareInput')

export type UpdateSMBFileShareInput = typeof UpdateSMBFileShareInputSchema.infer

export const UpdateSMBFileShareVisibilityOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })

export type UpdateSMBFileShareVisibilityOutput =
  typeof UpdateSMBFileShareVisibilityOutputSchema.infer

export const UpdateSMBFileShareVisibilityInputSchema = type({
  GatewayARN: GatewayARNSchema,
  FileSharesVisible: type(Boolean2Schema).and(
    type('unknown').describe('The shares on this gateway appear when listing shares.'),
  ),
})

export type UpdateSMBFileShareVisibilityInput = typeof UpdateSMBFileShareVisibilityInputSchema.infer

export const UpdateSMBLocalGroupsOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })

export type UpdateSMBLocalGroupsOutput = typeof UpdateSMBLocalGroupsOutputSchema.infer

export const UpdateSMBLocalGroupsInputSchema = type({
  GatewayARN: GatewayARNSchema,
  SMBLocalGroups: type(SMBLocalGroupsSchema).and(
    type('unknown').describe(
      'A list of Active Directory users and groups that you want to grant special permissions for SMB file shares on the gateway.',
    ),
  ),
})

export type UpdateSMBLocalGroupsInput = typeof UpdateSMBLocalGroupsInputSchema.infer

export const UpdateSMBSecurityStrategyOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })

export type UpdateSMBSecurityStrategyOutput = typeof UpdateSMBSecurityStrategyOutputSchema.infer

export const UpdateSMBSecurityStrategyInputSchema = type({
  GatewayARN: GatewayARNSchema,
  SMBSecurityStrategy: type(SMBSecurityStrategySchema).and(
    type('unknown').describe(
      '<p>Specifies the type of security strategy.</p> <p>ClientSpecified: if you use this option, requests are established based on what is negotiated by the client. This option is recommended when you want to maximize compatibility across different clients in your environment. Supported only in S3 File Gateway.</p> <p>MandatorySigning: if you use this option, file gateway only allows connections from SMBv2 or SMBv3 clients that have signing enabled. This option works with SMB clients on Microsoft Windows Vista, Windows Server 2008 or newer.</p> <p>MandatoryEncryption: if you use this option, file gateway only allows connections from SMBv3 clients that have encryption enabled. This option is highly recommended for environments that handle sensitive data. This option works with SMB clients on Microsoft Windows 8, Windows Server 2012 or newer.</p>',
    ),
  ),
})

export type UpdateSMBSecurityStrategyInput = typeof UpdateSMBSecurityStrategyInputSchema.infer

export const UpdateSnapshotScheduleOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
    ),
  ),
}).describe(
  'A JSON object containing the Amazon Resource Name (ARN) of the updated storage volume.',
)

export type UpdateSnapshotScheduleOutput = typeof UpdateSnapshotScheduleOutputSchema.infer

export const UpdateSnapshotScheduleInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
    ),
  ),
  StartAt: type(HourOfDaySchema).and(
    type('unknown').describe(
      'The hour of the day at which the snapshot schedule begins represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
    ),
  ),
  RecurrenceInHours: type(RecurrenceInHoursSchema).and(
    type('unknown').describe(
      'Frequency of snapshots. Specify the number of hours between snapshots.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'Optional description of the snapshot that overwrites the existing description.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
    ),
  ),
}).describe(
  '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateSnapshotScheduleInput$Description</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$RecurrenceInHours</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$StartAt</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$VolumeARN</a> </p> </li> </ul>',
)

export type UpdateSnapshotScheduleInput = typeof UpdateSnapshotScheduleInputSchema.infer

export const UpdateVTLDeviceTypeOutputSchema = type({
  'VTLDeviceARN?': type(VTLDeviceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the medium changer you have selected.',
    ),
  ),
}).describe('UpdateVTLDeviceTypeOutput')

export type UpdateVTLDeviceTypeOutput = typeof UpdateVTLDeviceTypeOutputSchema.infer

export const DeviceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type DeviceType = typeof DeviceTypeSchema.infer

export const UpdateVTLDeviceTypeInputSchema = type({
  VTLDeviceARN: type(VTLDeviceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the medium changer you want to select.',
    ),
  ),
  DeviceType: type(DeviceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of medium changer you want to select.</p> <p>Valid Values: <code>STK-L700</code> | <code>AWS-Gateway-VTL</code> | <code>IBM-03584L32-0402</code> </p>',
    ),
  ),
})

export type UpdateVTLDeviceTypeInput = typeof UpdateVTLDeviceTypeInputSchema.infer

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

export const postXAmzTargetStorageGateway20130630ActivateGatewayHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ActivateGateway'",
    })['~standard'],
  },
  json: { '~standard': ActivateGatewayInputSchema['~standard'] },
  response: { '~standard': ActivateGatewayOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630AddCacheHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.AddCache'",
    })['~standard'],
  },
  json: { '~standard': AddCacheInputSchema['~standard'] },
  response: { '~standard': AddCacheOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630AddTagsToResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.AddTagsToResource'",
    })['~standard'],
  },
  json: { '~standard': AddTagsToResourceInputSchema['~standard'] },
  response: { '~standard': AddTagsToResourceOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630AddUploadBufferHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.AddUploadBuffer'",
    })['~standard'],
  },
  json: { '~standard': AddUploadBufferInputSchema['~standard'] },
  response: { '~standard': AddUploadBufferOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630AddWorkingStorageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.AddWorkingStorage'",
    })['~standard'],
  },
  json: { '~standard': AddWorkingStorageInputSchema['~standard'] },
  response: { '~standard': AddWorkingStorageOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630AssignTapePoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.AssignTapePool'",
    })['~standard'],
  },
  json: { '~standard': AssignTapePoolInputSchema['~standard'] },
  response: { '~standard': AssignTapePoolOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630AssociateFileSystemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.AssociateFileSystem'",
    })['~standard'],
  },
  json: { '~standard': AssociateFileSystemInputSchema['~standard'] },
  response: { '~standard': AssociateFileSystemOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630AttachVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.AttachVolume'",
    })['~standard'],
  },
  json: { '~standard': AttachVolumeInputSchema['~standard'] },
  response: { '~standard': AttachVolumeOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630CancelArchivalHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.CancelArchival'",
    })['~standard'],
  },
  json: { '~standard': CancelArchivalInputSchema['~standard'] },
  response: { '~standard': CancelArchivalOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630CancelRetrievalHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.CancelRetrieval'",
    })['~standard'],
  },
  json: { '~standard': CancelRetrievalInputSchema['~standard'] },
  response: { '~standard': CancelRetrievalOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630CreateCachediSCSIVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.CreateCachediSCSIVolume'",
    })['~standard'],
  },
  json: { '~standard': CreateCachediSCSIVolumeInputSchema['~standard'] },
  response: { '~standard': CreateCachediSCSIVolumeOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630CreateNFSFileShareHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.CreateNFSFileShare'",
    })['~standard'],
  },
  json: { '~standard': CreateNFSFileShareInputSchema['~standard'] },
  response: { '~standard': CreateNFSFileShareOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630CreateSMBFileShareHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.CreateSMBFileShare'",
    })['~standard'],
  },
  json: { '~standard': CreateSMBFileShareInputSchema['~standard'] },
  response: { '~standard': CreateSMBFileShareOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630CreateSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.CreateSnapshot'",
    })['~standard'],
  },
  json: { '~standard': CreateSnapshotInputSchema['~standard'] },
  response: { '~standard': CreateSnapshotOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint'",
      })['~standard'],
    },
    json: { '~standard': CreateSnapshotFromVolumeRecoveryPointInputSchema['~standard'] },
    response: { '~standard': CreateSnapshotFromVolumeRecoveryPointOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630CreateStorediSCSIVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.CreateStorediSCSIVolume'",
    })['~standard'],
  },
  json: { '~standard': CreateStorediSCSIVolumeInputSchema['~standard'] },
  response: { '~standard': CreateStorediSCSIVolumeOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630CreateTapePoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.CreateTapePool'",
    })['~standard'],
  },
  json: { '~standard': CreateTapePoolInputSchema['~standard'] },
  response: { '~standard': CreateTapePoolOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630CreateTapeWithBarcodeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.CreateTapeWithBarcode'",
    })['~standard'],
  },
  json: { '~standard': CreateTapeWithBarcodeInputSchema['~standard'] },
  response: { '~standard': CreateTapeWithBarcodeOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630CreateTapesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.CreateTapes'",
    })['~standard'],
  },
  json: { '~standard': CreateTapesInputSchema['~standard'] },
  response: { '~standard': CreateTapesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy'",
      })['~standard'],
    },
    json: { '~standard': DeleteAutomaticTapeCreationPolicyInputSchema['~standard'] },
    response: { '~standard': DeleteAutomaticTapeCreationPolicyOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630DeleteBandwidthRateLimitHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteBandwidthRateLimit'",
    })['~standard'],
  },
  json: { '~standard': DeleteBandwidthRateLimitInputSchema['~standard'] },
  response: { '~standard': DeleteBandwidthRateLimitOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DeleteChapCredentialsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteChapCredentials'",
    })['~standard'],
  },
  json: { '~standard': DeleteChapCredentialsInputSchema['~standard'] },
  response: { '~standard': DeleteChapCredentialsOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DeleteFileShareHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteFileShare'",
    })['~standard'],
  },
  json: { '~standard': DeleteFileShareInputSchema['~standard'] },
  response: { '~standard': DeleteFileShareOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DeleteGatewayHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteGateway'",
    })['~standard'],
  },
  json: { '~standard': DeleteGatewayInputSchema['~standard'] },
  response: { '~standard': DeleteGatewayOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DeleteSnapshotScheduleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteSnapshotSchedule'",
    })['~standard'],
  },
  json: { '~standard': DeleteSnapshotScheduleInputSchema['~standard'] },
  response: { '~standard': DeleteSnapshotScheduleOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DeleteTapeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteTape'",
    })['~standard'],
  },
  json: { '~standard': DeleteTapeInputSchema['~standard'] },
  response: { '~standard': DeleteTapeOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DeleteTapeArchiveHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteTapeArchive'",
    })['~standard'],
  },
  json: { '~standard': DeleteTapeArchiveInputSchema['~standard'] },
  response: { '~standard': DeleteTapeArchiveOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DeleteTapePoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteTapePool'",
    })['~standard'],
  },
  json: { '~standard': DeleteTapePoolInputSchema['~standard'] },
  response: { '~standard': DeleteTapePoolOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DeleteVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteVolume'",
    })['~standard'],
  },
  json: { '~standard': DeleteVolumeInputSchema['~standard'] },
  response: { '~standard': DeleteVolumeOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.DescribeAvailabilityMonitorTest'",
      })['~standard'],
    },
    json: { '~standard': DescribeAvailabilityMonitorTestInputSchema['~standard'] },
    response: { '~standard': DescribeAvailabilityMonitorTestOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeBandwidthRateLimit'",
    })['~standard'],
  },
  json: { '~standard': DescribeBandwidthRateLimitInputSchema['~standard'] },
  response: { '~standard': DescribeBandwidthRateLimitOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.DescribeBandwidthRateLimitSchedule'",
      })['~standard'],
    },
    json: { '~standard': DescribeBandwidthRateLimitScheduleInputSchema['~standard'] },
    response: { '~standard': DescribeBandwidthRateLimitScheduleOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630DescribeCacheHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeCache'",
    })['~standard'],
  },
  json: { '~standard': DescribeCacheInputSchema['~standard'] },
  response: { '~standard': DescribeCacheOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeCachediSCSIVolumes'",
    })['~standard'],
  },
  json: { '~standard': DescribeCachediSCSIVolumesInputSchema['~standard'] },
  response: { '~standard': DescribeCachediSCSIVolumesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeChapCredentialsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeChapCredentials'",
    })['~standard'],
  },
  json: { '~standard': DescribeChapCredentialsInputSchema['~standard'] },
  response: { '~standard': DescribeChapCredentialsOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeFileSystemAssociationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.DescribeFileSystemAssociations'",
      })['~standard'],
    },
    json: { '~standard': DescribeFileSystemAssociationsInputSchema['~standard'] },
    response: { '~standard': DescribeFileSystemAssociationsOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630DescribeGatewayInformationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeGatewayInformation'",
    })['~standard'],
  },
  json: { '~standard': DescribeGatewayInformationInputSchema['~standard'] },
  response: { '~standard': DescribeGatewayInformationOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.DescribeMaintenanceStartTime'",
      })['~standard'],
    },
    json: { '~standard': DescribeMaintenanceStartTimeInputSchema['~standard'] },
    response: { '~standard': DescribeMaintenanceStartTimeOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630DescribeNFSFileSharesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeNFSFileShares'",
    })['~standard'],
  },
  json: { '~standard': DescribeNFSFileSharesInputSchema['~standard'] },
  response: { '~standard': DescribeNFSFileSharesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeSMBFileSharesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeSMBFileShares'",
    })['~standard'],
  },
  json: { '~standard': DescribeSMBFileSharesInputSchema['~standard'] },
  response: { '~standard': DescribeSMBFileSharesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeSMBSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeSMBSettings'",
    })['~standard'],
  },
  json: { '~standard': DescribeSMBSettingsInputSchema['~standard'] },
  response: { '~standard': DescribeSMBSettingsOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeSnapshotScheduleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeSnapshotSchedule'",
    })['~standard'],
  },
  json: { '~standard': DescribeSnapshotScheduleInputSchema['~standard'] },
  response: { '~standard': DescribeSnapshotScheduleOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeStorediSCSIVolumes'",
    })['~standard'],
  },
  json: { '~standard': DescribeStorediSCSIVolumesInputSchema['~standard'] },
  response: { '~standard': DescribeStorediSCSIVolumesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeTapeArchivesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeTapeArchives'",
    })['~standard'],
  },
  json: { '~standard': DescribeTapeArchivesInputSchema['~standard'] },
  response: { '~standard': DescribeTapeArchivesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeTapeRecoveryPoints'",
    })['~standard'],
  },
  json: { '~standard': DescribeTapeRecoveryPointsInputSchema['~standard'] },
  response: { '~standard': DescribeTapeRecoveryPointsOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeTapesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeTapes'",
    })['~standard'],
  },
  json: { '~standard': DescribeTapesInputSchema['~standard'] },
  response: { '~standard': DescribeTapesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeUploadBufferHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeUploadBuffer'",
    })['~standard'],
  },
  json: { '~standard': DescribeUploadBufferInputSchema['~standard'] },
  response: { '~standard': DescribeUploadBufferOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeVTLDevicesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeVTLDevices'",
    })['~standard'],
  },
  json: { '~standard': DescribeVTLDevicesInputSchema['~standard'] },
  response: { '~standard': DescribeVTLDevicesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DescribeWorkingStorageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DescribeWorkingStorage'",
    })['~standard'],
  },
  json: { '~standard': DescribeWorkingStorageInputSchema['~standard'] },
  response: { '~standard': DescribeWorkingStorageOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DetachVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DetachVolume'",
    })['~standard'],
  },
  json: { '~standard': DetachVolumeInputSchema['~standard'] },
  response: { '~standard': DetachVolumeOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DisableGatewayHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DisableGateway'",
    })['~standard'],
  },
  json: { '~standard': DisableGatewayInputSchema['~standard'] },
  response: { '~standard': DisableGatewayOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630DisassociateFileSystemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DisassociateFileSystem'",
    })['~standard'],
  },
  json: { '~standard': DisassociateFileSystemInputSchema['~standard'] },
  response: { '~standard': DisassociateFileSystemOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630JoinDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.JoinDomain'",
    })['~standard'],
  },
  json: { '~standard': JoinDomainInputSchema['~standard'] },
  response: { '~standard': JoinDomainOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.ListAutomaticTapeCreationPolicies'",
      })['~standard'],
    },
    json: { '~standard': ListAutomaticTapeCreationPoliciesInputSchema['~standard'] },
    response: { '~standard': ListAutomaticTapeCreationPoliciesOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630ListFileSharesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ListFileShares'",
    })['~standard'],
  },
  json: { '~standard': ListFileSharesInputSchema['~standard'] },
  response: { '~standard': ListFileSharesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ListFileSystemAssociationsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ListFileSystemAssociations'",
    })['~standard'],
  },
  json: { '~standard': ListFileSystemAssociationsInputSchema['~standard'] },
  response: { '~standard': ListFileSystemAssociationsOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ListGatewaysHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ListGateways'",
    })['~standard'],
  },
  json: { '~standard': ListGatewaysInputSchema['~standard'] },
  response: { '~standard': ListGatewaysOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ListLocalDisksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ListLocalDisks'",
    })['~standard'],
  },
  json: { '~standard': ListLocalDisksInputSchema['~standard'] },
  response: { '~standard': ListLocalDisksOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceInputSchema['~standard'] },
  response: { '~standard': ListTagsForResourceOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ListTapePoolsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ListTapePools'",
    })['~standard'],
  },
  json: { '~standard': ListTapePoolsInputSchema['~standard'] },
  response: { '~standard': ListTapePoolsOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ListTapesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ListTapes'",
    })['~standard'],
  },
  json: { '~standard': ListTapesInputSchema['~standard'] },
  response: { '~standard': ListTapesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ListVolumeInitiatorsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ListVolumeInitiators'",
    })['~standard'],
  },
  json: { '~standard': ListVolumeInitiatorsInputSchema['~standard'] },
  response: { '~standard': ListVolumeInitiatorsOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ListVolumeRecoveryPointsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ListVolumeRecoveryPoints'",
    })['~standard'],
  },
  json: { '~standard': ListVolumeRecoveryPointsInputSchema['~standard'] },
  response: { '~standard': ListVolumeRecoveryPointsOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ListVolumesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ListVolumes'",
    })['~standard'],
  },
  json: { '~standard': ListVolumesInputSchema['~standard'] },
  response: { '~standard': ListVolumesOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630NotifyWhenUploadedHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.NotifyWhenUploaded'",
    })['~standard'],
  },
  json: { '~standard': NotifyWhenUploadedInputSchema['~standard'] },
  response: { '~standard': NotifyWhenUploadedOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630RefreshCacheHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.RefreshCache'",
    })['~standard'],
  },
  json: { '~standard': RefreshCacheInputSchema['~standard'] },
  response: { '~standard': RefreshCacheOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630RemoveTagsFromResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.RemoveTagsFromResource'",
    })['~standard'],
  },
  json: { '~standard': RemoveTagsFromResourceInputSchema['~standard'] },
  response: { '~standard': RemoveTagsFromResourceOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ResetCacheHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ResetCache'",
    })['~standard'],
  },
  json: { '~standard': ResetCacheInputSchema['~standard'] },
  response: { '~standard': ResetCacheOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630RetrieveTapeArchiveHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.RetrieveTapeArchive'",
    })['~standard'],
  },
  json: { '~standard': RetrieveTapeArchiveInputSchema['~standard'] },
  response: { '~standard': RetrieveTapeArchiveOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.RetrieveTapeRecoveryPoint'",
    })['~standard'],
  },
  json: { '~standard': RetrieveTapeRecoveryPointInputSchema['~standard'] },
  response: { '~standard': RetrieveTapeRecoveryPointOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630SetLocalConsolePasswordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.SetLocalConsolePassword'",
    })['~standard'],
  },
  json: { '~standard': SetLocalConsolePasswordInputSchema['~standard'] },
  response: { '~standard': SetLocalConsolePasswordOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630SetSMBGuestPasswordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.SetSMBGuestPassword'",
    })['~standard'],
  },
  json: { '~standard': SetSMBGuestPasswordInputSchema['~standard'] },
  response: { '~standard': SetSMBGuestPasswordOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630ShutdownGatewayHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.ShutdownGateway'",
    })['~standard'],
  },
  json: { '~standard': ShutdownGatewayInputSchema['~standard'] },
  response: { '~standard': ShutdownGatewayOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630StartAvailabilityMonitorTestHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.StartAvailabilityMonitorTest'",
      })['~standard'],
    },
    json: { '~standard': StartAvailabilityMonitorTestInputSchema['~standard'] },
    response: { '~standard': StartAvailabilityMonitorTestOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630StartGatewayHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.StartGateway'",
    })['~standard'],
  },
  json: { '~standard': StartGatewayInputSchema['~standard'] },
  response: { '~standard': StartGatewayOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy'",
      })['~standard'],
    },
    json: { '~standard': UpdateAutomaticTapeCreationPolicyInputSchema['~standard'] },
    response: { '~standard': UpdateAutomaticTapeCreationPolicyOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateBandwidthRateLimit'",
    })['~standard'],
  },
  json: { '~standard': UpdateBandwidthRateLimitInputSchema['~standard'] },
  response: { '~standard': UpdateBandwidthRateLimitOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.UpdateBandwidthRateLimitSchedule'",
      })['~standard'],
    },
    json: { '~standard': UpdateBandwidthRateLimitScheduleInputSchema['~standard'] },
    response: { '~standard': UpdateBandwidthRateLimitScheduleOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630UpdateChapCredentialsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateChapCredentials'",
    })['~standard'],
  },
  json: { '~standard': UpdateChapCredentialsInputSchema['~standard'] },
  response: { '~standard': UpdateChapCredentialsOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateFileSystemAssociationHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.UpdateFileSystemAssociation'",
      })['~standard'],
    },
    json: { '~standard': UpdateFileSystemAssociationInputSchema['~standard'] },
    response: { '~standard': UpdateFileSystemAssociationOutputSchema['~standard'] },
  },
)

export const postXAmzTargetStorageGateway20130630UpdateGatewayInformationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateGatewayInformation'",
    })['~standard'],
  },
  json: { '~standard': UpdateGatewayInformationInputSchema['~standard'] },
  response: { '~standard': UpdateGatewayInformationOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateGatewaySoftwareNow'",
    })['~standard'],
  },
  json: { '~standard': UpdateGatewaySoftwareNowInputSchema['~standard'] },
  response: { '~standard': UpdateGatewaySoftwareNowOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateMaintenanceStartTime'",
    })['~standard'],
  },
  json: { '~standard': UpdateMaintenanceStartTimeInputSchema['~standard'] },
  response: { '~standard': UpdateMaintenanceStartTimeOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateNFSFileShareHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateNFSFileShare'",
    })['~standard'],
  },
  json: { '~standard': UpdateNFSFileShareInputSchema['~standard'] },
  response: { '~standard': UpdateNFSFileShareOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateSMBFileShareHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateSMBFileShare'",
    })['~standard'],
  },
  json: { '~standard': UpdateSMBFileShareInputSchema['~standard'] },
  response: { '~standard': UpdateSMBFileShareOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.UpdateSMBFileShareVisibility'",
      })['~standard'],
    },
    json: { '~standard': UpdateSMBFileShareVisibilityInputSchema['~standard'] },
    response: { '~standard': UpdateSMBFileShareVisibilityOutputSchema['~standard'] },
  })

export const postXAmzTargetStorageGateway20130630UpdateSMBLocalGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateSMBLocalGroups'",
    })['~standard'],
  },
  json: { '~standard': UpdateSMBLocalGroupsInputSchema['~standard'] },
  response: { '~standard': UpdateSMBLocalGroupsOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateSMBSecurityStrategy'",
    })['~standard'],
  },
  json: { '~standard': UpdateSMBSecurityStrategyInputSchema['~standard'] },
  response: { '~standard': UpdateSMBSecurityStrategyOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateSnapshotScheduleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateSnapshotSchedule'",
    })['~standard'],
  },
  json: { '~standard': UpdateSnapshotScheduleInputSchema['~standard'] },
  response: { '~standard': UpdateSnapshotScheduleOutputSchema['~standard'] },
})

export const postXAmzTargetStorageGateway20130630UpdateVTLDeviceTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateVTLDeviceType'",
    })['~standard'],
  },
  json: { '~standard': UpdateVTLDeviceTypeInputSchema['~standard'] },
  response: { '~standard': UpdateVTLDeviceTypeOutputSchema['~standard'] },
})
