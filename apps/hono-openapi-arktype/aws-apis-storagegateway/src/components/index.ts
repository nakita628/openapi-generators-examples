import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GatewayARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe(
    'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
  )
  .configure({ ref: 'GatewayARN' })

export type GatewayARN = typeof GatewayARNSchema.infer

export const ActivateGatewayOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })
  .describe(
    '<p>Storage Gateway returns the Amazon Resource Name (ARN) of the activated gateway. It is a string made of information such as your account, gateway name, and Amazon Web Services Region. This ARN is used to reference the gateway in other API operations as well as resource-based authorization.</p> <note> <p>For gateways activated prior to September 02, 2015, the gateway ARN contains the gateway name rather than the gateway ID. Changing the name of the gateway has no effect on the gateway ARN.</p> </note>',
  )
  .configure({ ref: 'ActivateGatewayOutput' })

export type ActivateGatewayOutput = typeof ActivateGatewayOutputSchema.infer

export const ActivationKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'ActivationKey' })

export type ActivationKey = typeof ActivationKeySchema.infer

export const GatewayNameSchema = type('string')
  .and(/^[ -\.0-\[\]-~]*[!-\.0-\[\]-~][ -\.0-\[\]-~]*$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('The name you configured for your gateway.')
  .configure({ ref: 'GatewayName' })

export type GatewayName = typeof GatewayNameSchema.infer

export const GatewayTimezoneSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'GatewayTimezone' })

export type GatewayTimezone = typeof GatewayTimezoneSchema.infer

export const RegionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .configure({ ref: 'RegionId' })

export type RegionId = typeof RegionIdSchema.infer

export const GatewayTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .configure({ ref: 'GatewayType' })

export type GatewayType = typeof GatewayTypeSchema.infer

export const TapeDriveTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'TapeDriveType' })

export type TapeDriveType = typeof TapeDriveTypeSchema.infer

export const MediumChangerTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'MediumChangerType' })

export type MediumChangerType = typeof MediumChangerTypeSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe("Tag key. The key can't start with aws:.")),
  Value: type(TagValueSchema).and(type('unknown').describe('Value of the tag key.')),
})
  .describe(
    'A key-value pair that helps you manage, filter, and search for your resource. Allowed characters: letters, white space, and numbers, representable in UTF-8, and the following characters: + - = . _ : /.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array().configure({ ref: 'Tags' })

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
})
  .describe(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>ActivateGatewayInput$ActivationKey</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayName</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayRegion</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayTimezone</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$MediumChangerType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$TapeDriveType</a> </p> </li> </ul>',
  )
  .configure({ ref: 'ActivateGatewayInput' })

export type ActivateGatewayInput = typeof ActivateGatewayInputSchema.infer

export const InvalidGatewayRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidGatewayRequestException',
})

export type InvalidGatewayRequestException = typeof InvalidGatewayRequestExceptionSchema.infer

export const InternalServerErrorSchema = type('unknown').configure({ ref: 'InternalServerError' })

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const AddCacheOutputSchema = type({ 'GatewayARN?': GatewayARNSchema }).configure({
  ref: 'AddCacheOutput',
})

export type AddCacheOutput = typeof AddCacheOutputSchema.infer

export const DiskIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'DiskId' })

export type DiskId = typeof DiskIdSchema.infer

export const DiskIdsSchema = type(DiskIdSchema).array().configure({ ref: 'DiskIds' })

export type DiskIds = typeof DiskIdsSchema.infer

export const AddCacheInputSchema = type({
  GatewayARN: GatewayARNSchema,
  DiskIds: type(DiskIdsSchema).and(
    type('unknown').describe(
      'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
    ),
  ),
}).configure({ ref: 'AddCacheInput' })

export type AddCacheInput = typeof AddCacheInputSchema.infer

export const ResourceARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'ResourceARN' })

export type ResourceARN = typeof ResourceARNSchema.infer

export const AddTagsToResourceOutputSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource you want to add tags to.',
    ),
  ),
})
  .describe('AddTagsToResourceOutput')
  .configure({ ref: 'AddTagsToResourceOutput' })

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
})
  .describe('AddTagsToResourceInput')
  .configure({ ref: 'AddTagsToResourceInput' })

export type AddTagsToResourceInput = typeof AddTagsToResourceInputSchema.infer

export const AddUploadBufferOutputSchema = type({ 'GatewayARN?': GatewayARNSchema }).configure({
  ref: 'AddUploadBufferOutput',
})

export type AddUploadBufferOutput = typeof AddUploadBufferOutputSchema.infer

export const AddUploadBufferInputSchema = type({
  GatewayARN: GatewayARNSchema,
  DiskIds: type(DiskIdsSchema).and(
    type('unknown').describe(
      'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
    ),
  ),
}).configure({ ref: 'AddUploadBufferInput' })

export type AddUploadBufferInput = typeof AddUploadBufferInputSchema.infer

export const AddWorkingStorageOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })
  .describe(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway for which working storage was configured.',
  )
  .configure({ ref: 'AddWorkingStorageOutput' })

export type AddWorkingStorageOutput = typeof AddWorkingStorageOutputSchema.infer

export const AddWorkingStorageInputSchema = type({
  GatewayARN: GatewayARNSchema,
  DiskIds: type(DiskIdsSchema).and(
    type('unknown').describe(
      'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
    ),
  ),
})
  .describe(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>AddWorkingStorageInput$DiskIds</a> </p> </li> </ul>',
  )
  .configure({ ref: 'AddWorkingStorageInput' })

export type AddWorkingStorageInput = typeof AddWorkingStorageInputSchema.infer

export const TapeARNSchema = type('string')
  .and(/^arn:(aws|aws-cn|aws-us-gov):storagegateway:[a-z\-0-9]+:[0-9]+:tape\/[0-9A-Z]{5,16}$/)
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'TapeARN' })

export type TapeARN = typeof TapeARNSchema.infer

export const AssignTapePoolOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Names (ARN) of the virtual tape that was added to the tape pool.',
    ),
  ),
}).configure({ ref: 'AssignTapePoolOutput' })

export type AssignTapePoolOutput = typeof AssignTapePoolOutputSchema.infer

export const PoolIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'PoolId' })

export type PoolId = typeof PoolIdSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'boolean' })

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
}).configure({ ref: 'AssignTapePoolInput' })

export type AssignTapePoolInput = typeof AssignTapePoolInputSchema.infer

export const FileSystemAssociationARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'FileSystemAssociationARN' })

export type FileSystemAssociationARN = typeof FileSystemAssociationARNSchema.infer

export const AssociateFileSystemOutputSchema = type({
  'FileSystemAssociationARN?': type(FileSystemAssociationARNSchema).and(
    type('unknown').describe('The ARN of the newly created file system association.'),
  ),
}).configure({ ref: 'AssociateFileSystemOutput' })

export type AssociateFileSystemOutput = typeof AssociateFileSystemOutputSchema.infer

export const DomainUserNameSchema = type('string')
  .and(/^\w[\w\.\- ]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'DomainUserName' })

export type DomainUserName = typeof DomainUserNameSchema.infer

export const DomainUserPasswordSchema = type('string')
  .and(/^[ -~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'DomainUserPassword' })

export type DomainUserPassword = typeof DomainUserPasswordSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'ClientToken' })

export type ClientToken = typeof ClientTokenSchema.infer

export const FileSystemLocationARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'FileSystemLocationARN' })

export type FileSystemLocationARN = typeof FileSystemLocationARNSchema.infer

export const AuditDestinationARNSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'AuditDestinationARN' })

export type AuditDestinationARN = typeof AuditDestinationARNSchema.infer

export const CacheStaleTimeoutInSecondsSchema = type('number.integer').configure({
  ref: 'CacheStaleTimeoutInSeconds',
})

export type CacheStaleTimeoutInSeconds = typeof CacheStaleTimeoutInSecondsSchema.infer

export const CacheAttributesSchema = type({
  'CacheStaleTimeoutInSeconds?': type(CacheStaleTimeoutInSecondsSchema).and(
    type('unknown').describe(
      "<p>Refreshes a file share's cache by using Time To Live (TTL). TTL is the length of time since the last refresh after which access to the directory would cause the file gateway to first refresh that directory's contents from the Amazon S3 bucket or Amazon FSx file system. The TTL duration is in seconds.</p> <p>Valid Values:0, 300 to 2,592,000 seconds (5 minutes to 30 days)</p>",
    ),
  ),
})
  .describe('The refresh cache information for the file share or FSx file systems.')
  .configure({ ref: 'CacheAttributes' })

export type CacheAttributes = typeof CacheAttributesSchema.infer

export const IPV4AddressSchema = type('string')
  .and(/^((25[0-5]|(2[0-4]|1[0-9]|[1-9]|)[0-9])(\.(?!$)|$)){4}/)
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
  .configure({ ref: 'IPV4Address' })

export type IPV4Address = typeof IPV4AddressSchema.infer

export const IpAddressListSchema = type(type(IPV4AddressSchema).array())
  .and(type('0 <= unknown[] <= 1'))
  .configure({ ref: 'IpAddressList' })

export type IpAddressList = typeof IpAddressListSchema.infer

export const EndpointNetworkConfigurationSchema = type({
  'IpAddresses?': type(IpAddressListSchema).and(
    type('unknown').describe(
      '<p>A list of gateway IP addresses on which the associated Amazon FSx file system is available.</p> <note> <p>If multiple file systems are associated with this gateway, this field is required.</p> </note>',
    ),
  ),
})
  .describe(
    'Specifies network configuration information for the gateway associated with the Amazon FSx file system.',
  )
  .configure({ ref: 'EndpointNetworkConfiguration' })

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
}).configure({ ref: 'AssociateFileSystemInput' })

export type AssociateFileSystemInput = typeof AssociateFileSystemInputSchema.infer

export const VolumeARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'VolumeARN' })

export type VolumeARN = typeof VolumeARNSchema.infer

export const TargetARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'))
  .configure({ ref: 'TargetARN' })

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
})
  .describe('AttachVolumeOutput')
  .configure({ ref: 'AttachVolumeOutput' })

export type AttachVolumeOutput = typeof AttachVolumeOutputSchema.infer

export const TargetNameSchema = type('string')
  .and(/^[-\.;a-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'TargetName' })

export type TargetName = typeof TargetNameSchema.infer

export const NetworkInterfaceIdSchema = type('string')
  .and(/\A(25[0-5]|2[0-4]\d|[0-1]?\d?\d)(\.(25[0-5]|2[0-4]\d|[0-1]?\d?\d)){3}\z/)
  .configure({ ref: 'NetworkInterfaceId' })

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
})
  .describe('AttachVolumeInput')
  .configure({ ref: 'AttachVolumeInput' })

export type AttachVolumeInput = typeof AttachVolumeInputSchema.infer

export const CancelArchivalOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape for which archiving was canceled.',
    ),
  ),
})
  .describe('CancelArchivalOutput')
  .configure({ ref: 'CancelArchivalOutput' })

export type CancelArchivalOutput = typeof CancelArchivalOutputSchema.infer

export const CancelArchivalInputSchema = type({
  GatewayARN: GatewayARNSchema,
  TapeARN: type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape you want to cancel archiving for.',
    ),
  ),
})
  .describe('CancelArchivalInput')
  .configure({ ref: 'CancelArchivalInput' })

export type CancelArchivalInput = typeof CancelArchivalInputSchema.infer

export const CancelRetrievalOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape for which retrieval was canceled.',
    ),
  ),
})
  .describe('CancelRetrievalOutput')
  .configure({ ref: 'CancelRetrievalOutput' })

export type CancelRetrievalOutput = typeof CancelRetrievalOutputSchema.infer

export const CancelRetrievalInputSchema = type({
  GatewayARN: GatewayARNSchema,
  TapeARN: type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape you want to cancel retrieval for.',
    ),
  ),
})
  .describe('CancelRetrievalInput')
  .configure({ ref: 'CancelRetrievalInput' })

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
}).configure({ ref: 'CreateCachediSCSIVolumeOutput' })

export type CreateCachediSCSIVolumeOutput = typeof CreateCachediSCSIVolumeOutputSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'long' })

export type Long = typeof LongSchema.infer

export const SnapshotIdSchema = type('string')
  .and(/\Asnap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})\z/)
  .configure({ ref: 'SnapshotId' })

export type SnapshotId = typeof SnapshotIdSchema.infer

export const Boolean2Schema = type('boolean').configure({ ref: 'Boolean' })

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
  .configure({ ref: 'KMSKey' })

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
}).configure({ ref: 'CreateCachediSCSIVolumeInput' })

export type CreateCachediSCSIVolumeInput = typeof CreateCachediSCSIVolumeInputSchema.infer

export const FileShareARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe('The Amazon Resource Name (ARN) of the file share.')
  .configure({ ref: 'FileShareARN' })

export type FileShareARN = typeof FileShareARNSchema.infer

export const CreateNFSFileShareOutputSchema = type({
  'FileShareARN?': type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the newly created file share.'),
  ),
})
  .describe('CreateNFSFileShareOutput')
  .configure({ ref: 'CreateNFSFileShareOutput' })

export type CreateNFSFileShareOutput = typeof CreateNFSFileShareOutputSchema.infer

export const PermissionModeSchema = type('string')
  .and(/^[0-7]{4}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
  .configure({ ref: 'PermissionMode' })

export type PermissionMode = typeof PermissionModeSchema.infer

export const PermissionIdSchema = type(
  'number.integer >= 0 & number.integer <= 4294967294',
).configure({ ref: 'PermissionId' })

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
})
  .describe(
    "Describes Network File System (NFS) file share default values. Files and folders stored as Amazon S3 objects in S3 buckets don't, by default, have Unix file permissions assigned to them. Upon discovery in an S3 bucket by Storage Gateway, the S3 objects that represent files and folders are assigned these default Unix permissions. This operation is only supported for S3 File Gateways.",
  )
  .configure({ ref: 'NFSFileShareDefaults' })

export type NFSFileShareDefaults = typeof NFSFileShareDefaultsSchema.infer

export const RoleSchema = type('string')
  .and(/^arn:(aws|aws-cn|aws-us-gov):iam::([0-9]+):role\/(\S+)$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    'The ARN of the IAM role that an S3 File Gateway assumes when it accesses the underlying storage.',
  )
  .configure({ ref: 'Role' })

export type Role = typeof RoleSchema.infer

export const LocationARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
  .narrow((data, ctx) => [...data].length <= 1400 || ctx.mustBe('at most 1400 characters'))
  .describe(
    '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
  )
  .configure({ ref: 'LocationARN' })

export type LocationARN = typeof LocationARNSchema.infer

export const StorageClassSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('<p/>')
  .configure({ ref: 'StorageClass' })

export type StorageClass = typeof StorageClassSchema.infer

export const ObjectACLSchema = type(
  "'private' | 'public-read' | 'public-read-write' | 'authenticated-read' | 'bucket-owner-read' | 'bucket-owner-full-control' | 'aws-exec-read'",
)
  .describe(
    'A value that sets the access control list (ACL) permission for objects in the S3 bucket that an S3 File Gateway puts objects into. The default value is <code>private</code>.',
  )
  .configure({ ref: 'ObjectACL' })

export type ObjectACL = typeof ObjectACLSchema.infer

export const IPV4AddressCIDRSchema = type('string')
  .and(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/([0-9]|[1-2][0-9]|3[0-2]))?$/,
  )
  .configure({ ref: 'IPV4AddressCIDR' })

export type IPV4AddressCIDR = typeof IPV4AddressCIDRSchema.infer

export const FileShareClientListSchema = type(type(IPV4AddressCIDRSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe(
    'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
  )
  .configure({ ref: 'FileShareClientList' })

export type FileShareClientList = typeof FileShareClientListSchema.infer

export const SquashSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
  .describe(
    '<p>The user mapped to anonymous user. Valid options are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
  )
  .configure({ ref: 'Squash' })

export type Squash = typeof SquashSchema.infer

export const FileShareNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'FileShareName' })

export type FileShareName = typeof FileShareNameSchema.infer

export const NotificationPolicySchema = type('string')
  .and(/^\{[\w\s:\{\}\[\]"]*}$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'NotificationPolicy' })

export type NotificationPolicy = typeof NotificationPolicySchema.infer

export const DNSHostNameSchema = type('string')
  .and(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'DNSHostName' })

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
})
  .describe('CreateNFSFileShareInput')
  .configure({ ref: 'CreateNFSFileShareInput' })

export type CreateNFSFileShareInput = typeof CreateNFSFileShareInputSchema.infer

export const CreateSMBFileShareOutputSchema = type({
  'FileShareARN?': type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the newly created file share.'),
  ),
})
  .describe('CreateSMBFileShareOutput')
  .configure({ ref: 'CreateSMBFileShareOutput' })

export type CreateSMBFileShareOutput = typeof CreateSMBFileShareOutputSchema.infer

export const UserListUserSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'UserListUser' })

export type UserListUser = typeof UserListUserSchema.infer

export const UserListSchema = type(type(UserListUserSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'UserList' })

export type UserList = typeof UserListSchema.infer

export const AuthenticationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
  .describe(
    '<p>The authentication method of the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>',
  )
  .configure({ ref: 'Authentication' })

export type Authentication = typeof AuthenticationSchema.infer

export const CaseSensitivitySchema = type("'ClientSpecified' | 'CaseSensitive'").configure({
  ref: 'CaseSensitivity',
})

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
})
  .describe('CreateSMBFileShareInput')
  .configure({ ref: 'CreateSMBFileShareInput' })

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
})
  .describe('A JSON object containing the following fields:')
  .configure({ ref: 'CreateSnapshotOutput' })

export type CreateSnapshotOutput = typeof CreateSnapshotOutputSchema.infer

export const SnapshotDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'SnapshotDescription' })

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
})
  .describe(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateSnapshotInput$SnapshotDescription</a> </p> </li> <li> <p> <a>CreateSnapshotInput$VolumeARN</a> </p> </li> </ul>',
  )
  .configure({ ref: 'CreateSnapshotInput' })

export type CreateSnapshotInput = typeof CreateSnapshotInputSchema.infer

export const ServiceUnavailableErrorSchema = type('unknown').configure({
  ref: 'ServiceUnavailableError',
})

export type ServiceUnavailableError = typeof ServiceUnavailableErrorSchema.infer

export const StringSchema = type('string').configure({ ref: 'string' })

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
}).configure({ ref: 'CreateSnapshotFromVolumeRecoveryPointOutput' })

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
}).configure({ ref: 'CreateSnapshotFromVolumeRecoveryPointInput' })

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
})
  .describe('A JSON object containing the following fields:')
  .configure({ ref: 'CreateStorediSCSIVolumeOutput' })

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
})
  .describe(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateStorediSCSIVolumeInput$DiskId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$NetworkInterfaceId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$PreserveExistingData</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$SnapshotId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$TargetName</a> </p> </li> </ul>',
  )
  .configure({ ref: 'CreateStorediSCSIVolumeInput' })

export type CreateStorediSCSIVolumeInput = typeof CreateStorediSCSIVolumeInputSchema.infer

export const PoolARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'PoolARN' })

export type PoolARN = typeof PoolARNSchema.infer

export const CreateTapePoolOutputSchema = type({
  'PoolARN?': type(PoolARNSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Name (ARN) that represents the custom tape pool. Use the <a>ListTapePools</a> operation to return a list of tape pools for your account and Amazon Web Services Region.',
    ),
  ),
}).configure({ ref: 'CreateTapePoolOutput' })

export type CreateTapePoolOutput = typeof CreateTapePoolOutputSchema.infer

export const PoolNameSchema = type('string')
  .and(/^[ -\.0-\[\]-~]*[!-\.0-\[\]-~][ -\.0-\[\]-~]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'PoolName' })

export type PoolName = typeof PoolNameSchema.infer

export const TapeStorageClassSchema = type("'DEEP_ARCHIVE' | 'GLACIER'").configure({
  ref: 'TapeStorageClass',
})

export type TapeStorageClass = typeof TapeStorageClassSchema.infer

export const RetentionLockTypeSchema = type("'COMPLIANCE' | 'GOVERNANCE' | 'NONE'").configure({
  ref: 'RetentionLockType',
})

export type RetentionLockType = typeof RetentionLockTypeSchema.infer

export const RetentionLockTimeInDaysSchema = type(
  'number.integer >= 0 & number.integer <= 36500',
).configure({ ref: 'RetentionLockTimeInDays' })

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
}).configure({ ref: 'CreateTapePoolInput' })

export type CreateTapePoolInput = typeof CreateTapePoolInputSchema.infer

export const CreateTapeWithBarcodeOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'A unique Amazon Resource Name (ARN) that represents the virtual tape that was created.',
    ),
  ),
})
  .describe('CreateTapeOutput')
  .configure({ ref: 'CreateTapeWithBarcodeOutput' })

export type CreateTapeWithBarcodeOutput = typeof CreateTapeWithBarcodeOutputSchema.infer

export const TapeSizeSchema = type('number.integer').configure({ ref: 'TapeSize' })

export type TapeSize = typeof TapeSizeSchema.infer

export const TapeBarcodeSchema = type('string')
  .and(/^[A-Z0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .configure({ ref: 'TapeBarcode' })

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
})
  .describe('CreateTapeWithBarcodeInput')
  .configure({ ref: 'CreateTapeWithBarcodeInput' })

export type CreateTapeWithBarcodeInput = typeof CreateTapeWithBarcodeInputSchema.infer

export const TapeARNsSchema = type(TapeARNSchema)
  .array()
  .describe(
    "The Amazon Resource Name (ARN) of each of the tapes you want to list. If you don't specify a tape ARN, the response lists all tapes in both your VTL and VTS.",
  )
  .configure({ ref: 'TapeARNs' })

export type TapeARNs = typeof TapeARNsSchema.infer

export const CreateTapesOutputSchema = type({
  'TapeARNs?': type(TapeARNsSchema).and(
    type('unknown').describe(
      'A list of unique Amazon Resource Names (ARNs) that represents the virtual tapes that were created.',
    ),
  ),
})
  .describe('CreateTapeOutput')
  .configure({ ref: 'CreateTapesOutput' })

export type CreateTapesOutput = typeof CreateTapesOutputSchema.infer

export const NumTapesToCreateSchema = type('number.integer >= 1 & number.integer <= 10').configure({
  ref: 'NumTapesToCreate',
})

export type NumTapesToCreate = typeof NumTapesToCreateSchema.infer

export const TapeBarcodePrefixSchema = type('string')
  .and(/^[A-Z]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
  .configure({ ref: 'TapeBarcodePrefix' })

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
})
  .describe('CreateTapesInput')
  .configure({ ref: 'CreateTapesInput' })

export type CreateTapesInput = typeof CreateTapesInputSchema.infer

export const DeleteAutomaticTapeCreationPolicyOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).configure({ ref: 'DeleteAutomaticTapeCreationPolicyOutput' })

export type DeleteAutomaticTapeCreationPolicyOutput =
  typeof DeleteAutomaticTapeCreationPolicyOutputSchema.infer

export const DeleteAutomaticTapeCreationPolicyInputSchema = type({
  GatewayARN: GatewayARNSchema,
}).configure({ ref: 'DeleteAutomaticTapeCreationPolicyInput' })

export type DeleteAutomaticTapeCreationPolicyInput =
  typeof DeleteAutomaticTapeCreationPolicyInputSchema.infer

export const DeleteBandwidthRateLimitOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })
  .describe(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose bandwidth rate information was deleted.',
  )
  .configure({ ref: 'DeleteBandwidthRateLimitOutput' })

export type DeleteBandwidthRateLimitOutput = typeof DeleteBandwidthRateLimitOutputSchema.infer

export const BandwidthTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .configure({ ref: 'BandwidthType' })

export type BandwidthType = typeof BandwidthTypeSchema.infer

export const DeleteBandwidthRateLimitInputSchema = type({
  GatewayARN: GatewayARNSchema,
  BandwidthType: type(BandwidthTypeSchema).and(
    type('unknown').describe(
      '<p>One of the BandwidthType values that indicates the gateway bandwidth rate limit to delete.</p> <p>Valid Values: <code>UPLOAD</code> | <code>DOWNLOAD</code> | <code>ALL</code> </p>',
    ),
  ),
})
  .describe(
    '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DeleteBandwidthRateLimitInput$BandwidthType</a> </p> </li> </ul>',
  )
  .configure({ ref: 'DeleteBandwidthRateLimitInput' })

export type DeleteBandwidthRateLimitInput = typeof DeleteBandwidthRateLimitInputSchema.infer

export const IqnNameSchema = type('string')
  .and(/[0-9a-z:.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'IqnName' })

export type IqnName = typeof IqnNameSchema.infer

export const DeleteChapCredentialsOutputSchema = type({
  'TargetARN?': type(TargetARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target.'),
  ),
  'InitiatorName?': type(IqnNameSchema).and(
    type('unknown').describe('The iSCSI initiator that connects to the target.'),
  ),
})
  .describe('A JSON object containing the following fields:')
  .configure({ ref: 'DeleteChapCredentialsOutput' })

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
})
  .describe(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>DeleteChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>DeleteChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
  )
  .configure({ ref: 'DeleteChapCredentialsInput' })

export type DeleteChapCredentialsInput = typeof DeleteChapCredentialsInputSchema.infer

export const DeleteFileShareOutputSchema = type({
  'FileShareARN?': type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deleted file share.'),
  ),
})
  .describe('DeleteFileShareOutput')
  .configure({ ref: 'DeleteFileShareOutput' })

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
})
  .describe('DeleteFileShareInput')
  .configure({ ref: 'DeleteFileShareInput' })

export type DeleteFileShareInput = typeof DeleteFileShareInputSchema.infer

export const DeleteGatewayOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })
  .describe('A JSON object containing the ID of the deleted gateway.')
  .configure({ ref: 'DeleteGatewayOutput' })

export type DeleteGatewayOutput = typeof DeleteGatewayOutputSchema.infer

export const DeleteGatewayInputSchema = type({ GatewayARN: GatewayARNSchema })
  .describe('A JSON object containing the ID of the gateway to delete.')
  .configure({ ref: 'DeleteGatewayInput' })

export type DeleteGatewayInput = typeof DeleteGatewayInputSchema.infer

export const DeleteSnapshotScheduleOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe('The volume which snapshot schedule was deleted.'),
  ),
}).configure({ ref: 'DeleteSnapshotScheduleOutput' })

export type DeleteSnapshotScheduleOutput = typeof DeleteSnapshotScheduleOutputSchema.infer

export const DeleteSnapshotScheduleInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe('The volume which snapshot schedule to delete.'),
  ),
}).configure({ ref: 'DeleteSnapshotScheduleInput' })

export type DeleteSnapshotScheduleInput = typeof DeleteSnapshotScheduleInputSchema.infer

export const DeleteTapeOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deleted virtual tape.'),
  ),
})
  .describe('DeleteTapeOutput')
  .configure({ ref: 'DeleteTapeOutput' })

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
})
  .describe('DeleteTapeInput')
  .configure({ ref: 'DeleteTapeInput' })

export type DeleteTapeInput = typeof DeleteTapeInputSchema.infer

export const DeleteTapeArchiveOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape that was deleted from the virtual tape shelf (VTS).',
    ),
  ),
})
  .describe('DeleteTapeArchiveOutput')
  .configure({ ref: 'DeleteTapeArchiveOutput' })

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
})
  .describe('DeleteTapeArchiveInput')
  .configure({ ref: 'DeleteTapeArchiveInput' })

export type DeleteTapeArchiveInput = typeof DeleteTapeArchiveInputSchema.infer

export const DeleteTapePoolOutputSchema = type({
  'PoolARN?': type(PoolARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the custom tape pool being deleted.',
    ),
  ),
}).configure({ ref: 'DeleteTapePoolOutput' })

export type DeleteTapePoolOutput = typeof DeleteTapePoolOutputSchema.infer

export const DeleteTapePoolInputSchema = type({
  PoolARN: type(PoolARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom tape pool to delete.'),
  ),
}).configure({ ref: 'DeleteTapePoolInput' })

export type DeleteTapePoolInput = typeof DeleteTapePoolInputSchema.infer

export const DeleteVolumeOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the storage volume that was deleted. It is the same ARN you provided in the request.',
    ),
  ),
})
  .describe(
    'A JSON object containing the Amazon Resource Name (ARN) of the storage volume that was deleted.',
  )
  .configure({ ref: 'DeleteVolumeOutput' })

export type DeleteVolumeOutput = typeof DeleteVolumeOutputSchema.infer

export const DeleteVolumeInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
    ),
  ),
})
  .describe('A JSON object containing the <a>DeleteVolumeInput$VolumeARN</a> to delete.')
  .configure({ ref: 'DeleteVolumeInput' })

export type DeleteVolumeInput = typeof DeleteVolumeInputSchema.infer

export const AvailabilityMonitorTestStatusSchema = type(
  "'COMPLETE' | 'FAILED' | 'PENDING'",
).configure({ ref: 'AvailabilityMonitorTestStatus' })

export type AvailabilityMonitorTestStatus = typeof AvailabilityMonitorTestStatusSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Time' })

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
}).configure({ ref: 'DescribeAvailabilityMonitorTestOutput' })

export type DescribeAvailabilityMonitorTestOutput =
  typeof DescribeAvailabilityMonitorTestOutputSchema.infer

export const DescribeAvailabilityMonitorTestInputSchema = type({
  GatewayARN: GatewayARNSchema,
}).configure({ ref: 'DescribeAvailabilityMonitorTestInput' })

export type DescribeAvailabilityMonitorTestInput =
  typeof DescribeAvailabilityMonitorTestInputSchema.infer

export const BandwidthUploadRateLimitSchema = type('number.integer >= 51200').configure({
  ref: 'BandwidthUploadRateLimit',
})

export type BandwidthUploadRateLimit = typeof BandwidthUploadRateLimitSchema.infer

export const BandwidthDownloadRateLimitSchema = type('number.integer >= 102400').configure({
  ref: 'BandwidthDownloadRateLimit',
})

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
})
  .describe('A JSON object containing the following fields:')
  .configure({ ref: 'DescribeBandwidthRateLimitOutput' })

export type DescribeBandwidthRateLimitOutput = typeof DescribeBandwidthRateLimitOutputSchema.infer

export const DescribeBandwidthRateLimitInputSchema = type({ GatewayARN: GatewayARNSchema })
  .describe('A JSON object containing the Amazon Resource Name (ARN) of the gateway.')
  .configure({ ref: 'DescribeBandwidthRateLimitInput' })

export type DescribeBandwidthRateLimitInput = typeof DescribeBandwidthRateLimitInputSchema.infer

export const HourOfDaySchema = type('number.integer >= 0 & number.integer <= 23').configure({
  ref: 'HourOfDay',
})

export type HourOfDay = typeof HourOfDaySchema.infer

export const MinuteOfHourSchema = type('number.integer >= 0 & number.integer <= 59').configure({
  ref: 'MinuteOfHour',
})

export type MinuteOfHour = typeof MinuteOfHourSchema.infer

export const DayOfWeekSchema = type('number.integer >= 0 & number.integer <= 6').configure({
  ref: 'DayOfWeek',
})

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const DaysOfWeekSchema = type(type(DayOfWeekSchema).array())
  .and(type('1 <= unknown[] <= 7'))
  .configure({ ref: 'DaysOfWeek' })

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
})
  .describe(
    ' Describes a bandwidth rate limit interval for a gateway. A bandwidth rate limit schedule consists of one or more bandwidth rate limit intervals. A bandwidth rate limit interval defines a period of time on one or more days of the week, during which bandwidth rate limits are specified for uploading, downloading, or both. ',
  )
  .configure({ ref: 'BandwidthRateLimitInterval' })

export type BandwidthRateLimitInterval = typeof BandwidthRateLimitIntervalSchema.infer

export const BandwidthRateLimitIntervalsSchema = type(
  type(BandwidthRateLimitIntervalSchema).array(),
)
  .and(type('0 <= unknown[] <= 20'))
  .configure({ ref: 'BandwidthRateLimitIntervals' })

export type BandwidthRateLimitIntervals = typeof BandwidthRateLimitIntervalsSchema.infer

export const DescribeBandwidthRateLimitScheduleOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'BandwidthRateLimitIntervals?': type(BandwidthRateLimitIntervalsSchema).and(
    type('unknown').describe(
      ' An array that contains the bandwidth rate limit intervals for a tape or volume gateway. ',
    ),
  ),
}).configure({ ref: 'DescribeBandwidthRateLimitScheduleOutput' })

export type DescribeBandwidthRateLimitScheduleOutput =
  typeof DescribeBandwidthRateLimitScheduleOutputSchema.infer

export const DescribeBandwidthRateLimitScheduleInputSchema = type({
  GatewayARN: GatewayARNSchema,
}).configure({ ref: 'DescribeBandwidthRateLimitScheduleInput' })

export type DescribeBandwidthRateLimitScheduleInput =
  typeof DescribeBandwidthRateLimitScheduleInputSchema.infer

export const DoubleSchema = type('number').configure({ ref: 'double' })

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
}).configure({ ref: 'DescribeCacheOutput' })

export type DescribeCacheOutput = typeof DescribeCacheOutputSchema.infer

export const DescribeCacheInputSchema = type({ GatewayARN: GatewayARNSchema }).configure({
  ref: 'DescribeCacheInput',
})

export type DescribeCacheInput = typeof DescribeCacheInputSchema.infer

export const VolumeIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
  .configure({ ref: 'VolumeId' })

export type VolumeId = typeof VolumeIdSchema.infer

export const VolumeTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'VolumeType' })

export type VolumeType = typeof VolumeTypeSchema.infer

export const VolumeStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'VolumeStatus' })

export type VolumeStatus = typeof VolumeStatusSchema.infer

export const VolumeAttachmentStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'VolumeAttachmentStatus' })

export type VolumeAttachmentStatus = typeof VolumeAttachmentStatusSchema.infer

export const DoubleObjectSchema = type('number').configure({ ref: 'DoubleObject' })

export type DoubleObject = typeof DoubleObjectSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'integer' })

export type Integer = typeof IntegerSchema.infer

export const PositiveIntObjectSchema = type('number.integer >= 1').configure({
  ref: 'PositiveIntObject',
})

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
})
  .describe('Lists iSCSI information about a volume.')
  .configure({ ref: 'VolumeiSCSIAttributes' })

export type VolumeiSCSIAttributes = typeof VolumeiSCSIAttributesSchema.infer

export const CreatedDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreatedDate' })

export type CreatedDate = typeof CreatedDateSchema.infer

export const VolumeUsedInBytesSchema = type('number.integer').configure({
  ref: 'VolumeUsedInBytes',
})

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
})
  .describe('Describes an iSCSI cached volume.')
  .configure({ ref: 'CachediSCSIVolume' })

export type CachediSCSIVolume = typeof CachediSCSIVolumeSchema.infer

export const CachediSCSIVolumesSchema = type(CachediSCSIVolumeSchema)
  .array()
  .configure({ ref: 'CachediSCSIVolumes' })

export type CachediSCSIVolumes = typeof CachediSCSIVolumesSchema.infer

export const DescribeCachediSCSIVolumesOutputSchema = type({
  'CachediSCSIVolumes?': type(CachediSCSIVolumesSchema).and(
    type('unknown').describe(
      'An array of objects where each object contains metadata about one cached volume.',
    ),
  ),
})
  .describe('A JSON object containing the following fields:')
  .configure({ ref: 'DescribeCachediSCSIVolumesOutput' })

export type DescribeCachediSCSIVolumesOutput = typeof DescribeCachediSCSIVolumesOutputSchema.infer

export const VolumeARNsSchema = type(VolumeARNSchema).array().configure({ ref: 'VolumeARNs' })

export type VolumeARNs = typeof VolumeARNsSchema.infer

export const DescribeCachediSCSIVolumesInputSchema = type({
  VolumeARNs: type(VolumeARNsSchema).and(
    type('unknown').describe(
      'An array of strings where each string represents the Amazon Resource Name (ARN) of a cached volume. All of the specified cached volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.',
    ),
  ),
}).configure({ ref: 'DescribeCachediSCSIVolumesInput' })

export type DescribeCachediSCSIVolumesInput = typeof DescribeCachediSCSIVolumesInputSchema.infer

export const ChapSecretSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'ChapSecret' })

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
})
  .describe(
    'Describes Challenge-Handshake Authentication Protocol (CHAP) information that supports authentication between your gateway and iSCSI initiators.',
  )
  .configure({ ref: 'ChapInfo' })

export type ChapInfo = typeof ChapInfoSchema.infer

export const ChapCredentialsSchema = type(ChapInfoSchema)
  .array()
  .configure({ ref: 'ChapCredentials' })

export type ChapCredentials = typeof ChapCredentialsSchema.infer

export const DescribeChapCredentialsOutputSchema = type({
  'ChapCredentials?': type(ChapCredentialsSchema).and(
    type('unknown').describe(
      '<p>An array of <a>ChapInfo</a> objects that represent CHAP credentials. Each object in the array contains CHAP credential information for one target-initiator pair. If no CHAP credentials are set, an empty array is returned. CHAP credential information is provided in a JSON object with the following fields:</p> <ul> <li> <p> <b>InitiatorName</b>: The iSCSI initiator that connects to the target.</p> </li> <li> <p> <b>SecretToAuthenticateInitiator</b>: The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.</p> </li> <li> <p> <b>SecretToAuthenticateTarget</b>: The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g. Windows client).</p> </li> <li> <p> <b>TargetARN</b>: The Amazon Resource Name (ARN) of the storage volume.</p> </li> </ul>',
    ),
  ),
})
  .describe('A JSON object containing the following fields:')
  .configure({ ref: 'DescribeChapCredentialsOutput' })

export type DescribeChapCredentialsOutput = typeof DescribeChapCredentialsOutputSchema.infer

export const DescribeChapCredentialsInputSchema = type({
  TargetARN: type(TargetARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
    ),
  ),
})
  .describe('A JSON object containing the Amazon Resource Name (ARN) of the iSCSI volume target.')
  .configure({ ref: 'DescribeChapCredentialsInput' })

export type DescribeChapCredentialsInput = typeof DescribeChapCredentialsInputSchema.infer

export const FileSystemAssociationStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'FileSystemAssociationStatus' })

export type FileSystemAssociationStatus = typeof FileSystemAssociationStatusSchema.infer

export const FileSystemAssociationSyncErrorCodeSchema = type('string').configure({
  ref: 'FileSystemAssociationSyncErrorCode',
})

export type FileSystemAssociationSyncErrorCode =
  typeof FileSystemAssociationSyncErrorCodeSchema.infer

export const FileSystemAssociationStatusDetailSchema = type({
  'ErrorCode?': type(FileSystemAssociationSyncErrorCodeSchema).and(
    type('unknown').describe('The error code for a given file system association status.'),
  ),
})
  .describe('Detailed information on file system association status.')
  .configure({ ref: 'FileSystemAssociationStatusDetail' })

export type FileSystemAssociationStatusDetail = typeof FileSystemAssociationStatusDetailSchema.infer

export const FileSystemAssociationStatusDetailsSchema = type(
  FileSystemAssociationStatusDetailSchema,
)
  .array()
  .configure({ ref: 'FileSystemAssociationStatusDetails' })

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
})
  .describe(
    'Describes the object returned by <code>DescribeFileSystemAssociations</code> that describes a created file system association.',
  )
  .configure({ ref: 'FileSystemAssociationInfo' })

export type FileSystemAssociationInfo = typeof FileSystemAssociationInfoSchema.infer

export const FileSystemAssociationInfoListSchema = type(FileSystemAssociationInfoSchema)
  .array()
  .configure({ ref: 'FileSystemAssociationInfoList' })

export type FileSystemAssociationInfoList = typeof FileSystemAssociationInfoListSchema.infer

export const DescribeFileSystemAssociationsOutputSchema = type({
  'FileSystemAssociationInfoList?': type(FileSystemAssociationInfoListSchema).and(
    type('unknown').describe(
      'An array containing the <code>FileSystemAssociationInfo</code> data type of each file system association to be described. ',
    ),
  ),
}).configure({ ref: 'DescribeFileSystemAssociationsOutput' })

export type DescribeFileSystemAssociationsOutput =
  typeof DescribeFileSystemAssociationsOutputSchema.infer

export const FileSystemAssociationARNListSchema = type(type(FileSystemAssociationARNSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'FileSystemAssociationARNList' })

export type FileSystemAssociationARNList = typeof FileSystemAssociationARNListSchema.infer

export const DescribeFileSystemAssociationsInputSchema = type({
  FileSystemAssociationARNList: type(FileSystemAssociationARNListSchema).and(
    type('unknown').describe(
      'An array containing the Amazon Resource Name (ARN) of each file system association to be described.',
    ),
  ),
}).configure({ ref: 'DescribeFileSystemAssociationsInput' })

export type DescribeFileSystemAssociationsInput =
  typeof DescribeFileSystemAssociationsInputSchema.infer

export const GatewayIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
  .configure({ ref: 'GatewayId' })

export type GatewayId = typeof GatewayIdSchema.infer

export const GatewayStateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .configure({ ref: 'GatewayState' })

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
})
  .describe("Describes a gateway's network interface.")
  .configure({ ref: 'NetworkInterface' })

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const GatewayNetworkInterfacesSchema = type(NetworkInterfaceSchema)
  .array()
  .configure({ ref: 'GatewayNetworkInterfaces' })

export type GatewayNetworkInterfaces = typeof GatewayNetworkInterfacesSchema.infer

export const NextUpdateAvailabilityDateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .configure({ ref: 'NextUpdateAvailabilityDate' })

export type NextUpdateAvailabilityDate = typeof NextUpdateAvailabilityDateSchema.infer

export const LastSoftwareUpdateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .configure({ ref: 'LastSoftwareUpdate' })

export type LastSoftwareUpdate = typeof LastSoftwareUpdateSchema.infer

export const Ec2InstanceIdSchema = type('string').configure({ ref: 'Ec2InstanceId' })

export type Ec2InstanceId = typeof Ec2InstanceIdSchema.infer

export const Ec2InstanceRegionSchema = type('string').configure({ ref: 'Ec2InstanceRegion' })

export type Ec2InstanceRegion = typeof Ec2InstanceRegionSchema.infer

export const CloudWatchLogGroupARNSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 562 || ctx.mustBe('at most 562 characters'))
  .configure({ ref: 'CloudWatchLogGroupARN' })

export type CloudWatchLogGroupARN = typeof CloudWatchLogGroupARNSchema.infer

export const HostEnvironmentSchema = type(
  "'VMWARE' | 'HYPER-V' | 'EC2' | 'KVM' | 'OTHER' | 'SNOWBALL'",
).configure({ ref: 'HostEnvironment' })

export type HostEnvironment = typeof HostEnvironmentSchema.infer

export const EndpointTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
  .configure({ ref: 'EndpointType' })

export type EndpointType = typeof EndpointTypeSchema.infer

export const SoftwareUpdatesEndDateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .configure({ ref: 'SoftwareUpdatesEndDate' })

export type SoftwareUpdatesEndDate = typeof SoftwareUpdatesEndDateSchema.infer

export const DeprecationDateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .configure({ ref: 'DeprecationDate' })

export type DeprecationDate = typeof DeprecationDateSchema.infer

export const GatewayCapacitySchema = type("'Small' | 'Medium' | 'Large'").configure({
  ref: 'GatewayCapacity',
})

export type GatewayCapacity = typeof GatewayCapacitySchema.infer

export const SupportedGatewayCapacitiesSchema = type(GatewayCapacitySchema)
  .array()
  .configure({ ref: 'SupportedGatewayCapacities' })

export type SupportedGatewayCapacities = typeof SupportedGatewayCapacitiesSchema.infer

export const HostEnvironmentIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'HostEnvironmentId' })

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
})
  .describe('A JSON object containing the following fields:')
  .configure({ ref: 'DescribeGatewayInformationOutput' })

export type DescribeGatewayInformationOutput = typeof DescribeGatewayInformationOutputSchema.infer

export const DescribeGatewayInformationInputSchema = type({ GatewayARN: GatewayARNSchema })
  .describe('A JSON object containing the ID of the gateway.')
  .configure({ ref: 'DescribeGatewayInformationInput' })

export type DescribeGatewayInformationInput = typeof DescribeGatewayInformationInputSchema.infer

export const DayOfMonthSchema = type('number.integer >= 1 & number.integer <= 28').configure({
  ref: 'DayOfMonth',
})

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
})
  .describe(
    '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DescribeMaintenanceStartTimeOutput$DayOfMonth</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$DayOfWeek</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$HourOfDay</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$MinuteOfHour</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$Timezone</a> </p> </li> </ul>',
  )
  .configure({ ref: 'DescribeMaintenanceStartTimeOutput' })

export type DescribeMaintenanceStartTimeOutput =
  typeof DescribeMaintenanceStartTimeOutputSchema.infer

export const DescribeMaintenanceStartTimeInputSchema = type({ GatewayARN: GatewayARNSchema })
  .describe('A JSON object containing the Amazon Resource Name (ARN) of the gateway.')
  .configure({ ref: 'DescribeMaintenanceStartTimeInput' })

export type DescribeMaintenanceStartTimeInput = typeof DescribeMaintenanceStartTimeInputSchema.infer

export const FileShareIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
  .describe('The ID of the file share.')
  .configure({ ref: 'FileShareId' })

export type FileShareId = typeof FileShareIdSchema.infer

export const FileShareStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    '<p>The status of the file share.</p> <p>Valid Values: <code>CREATING</code> | <code>UPDATING</code> | <code>AVAILABLE</code> | <code>DELETING</code> </p>',
  )
  .configure({ ref: 'FileShareStatus' })

export type FileShareStatus = typeof FileShareStatusSchema.infer

export const PathSchema = type('string')
  .describe('The file share path used by the NFS client to identify the mount point.')
  .configure({ ref: 'Path' })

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
})
  .describe(
    'The Unix file permissions and ownership information assigned, by default, to native S3 objects when an S3 File Gateway discovers them in S3 buckets. This operation is only supported in S3 File Gateways.',
  )
  .configure({ ref: 'NFSFileShareInfo' })

export type NFSFileShareInfo = typeof NFSFileShareInfoSchema.infer

export const NFSFileShareInfoListSchema = type(NFSFileShareInfoSchema)
  .array()
  .configure({ ref: 'NFSFileShareInfoList' })

export type NFSFileShareInfoList = typeof NFSFileShareInfoListSchema.infer

export const DescribeNFSFileSharesOutputSchema = type({
  'NFSFileShareInfoList?': type(NFSFileShareInfoListSchema).and(
    type('unknown').describe('An array containing a description for each requested file share.'),
  ),
})
  .describe('DescribeNFSFileSharesOutput')
  .configure({ ref: 'DescribeNFSFileSharesOutput' })

export type DescribeNFSFileSharesOutput = typeof DescribeNFSFileSharesOutputSchema.infer

export const FileShareARNListSchema = type(type(FileShareARNSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'FileShareARNList' })

export type FileShareARNList = typeof FileShareARNListSchema.infer

export const DescribeNFSFileSharesInputSchema = type({
  FileShareARNList: type(FileShareARNListSchema).and(
    type('unknown').describe(
      'An array containing the Amazon Resource Name (ARN) of each file share to be described.',
    ),
  ),
})
  .describe('DescribeNFSFileSharesInput')
  .configure({ ref: 'DescribeNFSFileSharesInput' })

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
})
  .describe(
    'The Windows file permissions and ownership information assigned, by default, to native S3 objects when S3 File Gateway discovers them in S3 buckets. This operation is only supported for S3 File Gateways.',
  )
  .configure({ ref: 'SMBFileShareInfo' })

export type SMBFileShareInfo = typeof SMBFileShareInfoSchema.infer

export const SMBFileShareInfoListSchema = type(SMBFileShareInfoSchema)
  .array()
  .configure({ ref: 'SMBFileShareInfoList' })

export type SMBFileShareInfoList = typeof SMBFileShareInfoListSchema.infer

export const DescribeSMBFileSharesOutputSchema = type({
  'SMBFileShareInfoList?': type(SMBFileShareInfoListSchema).and(
    type('unknown').describe('An array containing a description for each requested file share.'),
  ),
})
  .describe('DescribeSMBFileSharesOutput')
  .configure({ ref: 'DescribeSMBFileSharesOutput' })

export type DescribeSMBFileSharesOutput = typeof DescribeSMBFileSharesOutputSchema.infer

export const DescribeSMBFileSharesInputSchema = type({
  FileShareARNList: type(FileShareARNListSchema).and(
    type('unknown').describe(
      'An array containing the Amazon Resource Name (ARN) of each file share to be described.',
    ),
  ),
})
  .describe('DescribeSMBFileSharesInput')
  .configure({ ref: 'DescribeSMBFileSharesInput' })

export type DescribeSMBFileSharesInput = typeof DescribeSMBFileSharesInputSchema.infer

export const DomainNameSchema = type('string')
  .and(/^([a-zA-Z0-9]+[\\.-])+([a-zA-Z0-9])+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'DomainName' })

export type DomainName = typeof DomainNameSchema.infer

export const ActiveDirectoryStatusSchema = type(
  "'ACCESS_DENIED' | 'DETACHED' | 'JOINED' | 'JOINING' | 'NETWORK_ERROR' | 'TIMEOUT' | 'UNKNOWN_ERROR'",
).configure({ ref: 'ActiveDirectoryStatus' })

export type ActiveDirectoryStatus = typeof ActiveDirectoryStatusSchema.infer

export const SMBSecurityStrategySchema = type(
  "'ClientSpecified' | 'MandatorySigning' | 'MandatoryEncryption'",
).configure({ ref: 'SMBSecurityStrategy' })

export type SMBSecurityStrategy = typeof SMBSecurityStrategySchema.infer

export const SMBLocalGroupsSchema = type({
  'GatewayAdmins?': type(UserListSchema).and(
    type('unknown').describe(
      '<p>A list of Active Directory users and groups that have local Gateway Admin permissions. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>DOMAIN\\group1</code>, and <code>group1</code>.</p> <p>Gateway Admins can use the Shared Folders Microsoft Management Console snap-in to force-close files that are open and locked.</p>',
    ),
  ),
})
  .describe(
    'A list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
  )
  .configure({ ref: 'SMBLocalGroups' })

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
}).configure({ ref: 'DescribeSMBSettingsOutput' })

export type DescribeSMBSettingsOutput = typeof DescribeSMBSettingsOutputSchema.infer

export const DescribeSMBSettingsInputSchema = type({ GatewayARN: GatewayARNSchema }).configure({
  ref: 'DescribeSMBSettingsInput',
})

export type DescribeSMBSettingsInput = typeof DescribeSMBSettingsInputSchema.infer

export const RecurrenceInHoursSchema = type('number.integer >= 1 & number.integer <= 24').configure(
  { ref: 'RecurrenceInHours' },
)

export type RecurrenceInHours = typeof RecurrenceInHoursSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'Description' })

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
}).configure({ ref: 'DescribeSnapshotScheduleOutput' })

export type DescribeSnapshotScheduleOutput = typeof DescribeSnapshotScheduleOutputSchema.infer

export const DescribeSnapshotScheduleInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
    ),
  ),
})
  .describe(
    'A JSON object containing the <a>DescribeSnapshotScheduleInput$VolumeARN</a> of the volume.',
  )
  .configure({ ref: 'DescribeSnapshotScheduleInput' })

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
})
  .describe('Describes an iSCSI stored volume.')
  .configure({ ref: 'StorediSCSIVolume' })

export type StorediSCSIVolume = typeof StorediSCSIVolumeSchema.infer

export const StorediSCSIVolumesSchema = type(StorediSCSIVolumeSchema)
  .array()
  .configure({ ref: 'StorediSCSIVolumes' })

export type StorediSCSIVolumes = typeof StorediSCSIVolumesSchema.infer

export const DescribeStorediSCSIVolumesOutputSchema = type({
  'StorediSCSIVolumes?': type(StorediSCSIVolumesSchema).and(
    type('unknown').describe(
      '<p>Describes a single unit of output from <a>DescribeStorediSCSIVolumes</a>. The following fields are returned:</p> <ul> <li> <p> <code>ChapEnabled</code>: Indicates whether mutual CHAP is enabled for the iSCSI target.</p> </li> <li> <p> <code>LunNumber</code>: The logical disk number.</p> </li> <li> <p> <code>NetworkInterfaceId</code>: The network interface ID of the stored volume that initiator use to map the stored volume as an iSCSI target.</p> </li> <li> <p> <code>NetworkInterfacePort</code>: The port used to communicate with iSCSI targets.</p> </li> <li> <p> <code>PreservedExistingData</code>: Indicates when the stored volume was created, existing data on the underlying local disk was preserved.</p> </li> <li> <p> <code>SourceSnapshotId</code>: If the stored volume was created from a snapshot, this field contains the snapshot ID used, e.g. <code>snap-1122aabb</code>. Otherwise, this field is not included.</p> </li> <li> <p> <code>StorediSCSIVolumes</code>: An array of StorediSCSIVolume objects where each object contains metadata about one stored volume.</p> </li> <li> <p> <code>TargetARN</code>: The Amazon Resource Name (ARN) of the volume target.</p> </li> <li> <p> <code>VolumeARN</code>: The Amazon Resource Name (ARN) of the stored volume.</p> </li> <li> <p> <code>VolumeDiskId</code>: The disk ID of the local disk that was specified in the <a>CreateStorediSCSIVolume</a> operation.</p> </li> <li> <p> <code>VolumeId</code>: The unique identifier of the storage volume, e.g. <code>vol-1122AABB</code>.</p> </li> <li> <p> <code>VolumeiSCSIAttributes</code>: An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.</p> </li> <li> <p> <code>VolumeProgress</code>: Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the stored volume is not restoring or bootstrapping.</p> </li> <li> <p> <code>VolumeSizeInBytes</code>: The size of the volume in bytes.</p> </li> <li> <p> <code>VolumeStatus</code>: One of the <code>VolumeStatus</code> values that indicates the state of the volume.</p> </li> <li> <p> <code>VolumeType</code>: One of the enumeration values describing the type of the volume. Currently, only <code>STORED</code> volumes are supported.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'DescribeStorediSCSIVolumesOutput' })

export type DescribeStorediSCSIVolumesOutput = typeof DescribeStorediSCSIVolumesOutputSchema.infer

export const DescribeStorediSCSIVolumesInputSchema = type({
  VolumeARNs: type(VolumeARNsSchema).and(
    type('unknown').describe(
      'An array of strings where each string represents the Amazon Resource Name (ARN) of a stored volume. All of the specified stored volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.',
    ),
  ),
})
  .describe('A JSON object containing a list of <a>DescribeStorediSCSIVolumesInput$VolumeARNs</a>.')
  .configure({ ref: 'DescribeStorediSCSIVolumesInput' })

export type DescribeStorediSCSIVolumesInput = typeof DescribeStorediSCSIVolumesInputSchema.infer

export const TapeArchiveStatusSchema = type('string').configure({ ref: 'TapeArchiveStatus' })

export type TapeArchiveStatus = typeof TapeArchiveStatusSchema.infer

export const TapeUsageSchema = type('number.integer').configure({ ref: 'TapeUsage' })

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
})
  .describe('Represents a virtual tape that is archived in the virtual tape shelf (VTS).')
  .configure({ ref: 'TapeArchive' })

export type TapeArchive = typeof TapeArchiveSchema.infer

export const TapeArchivesSchema = type(TapeArchiveSchema).array().configure({ ref: 'TapeArchives' })

export type TapeArchives = typeof TapeArchivesSchema.infer

export const MarkerSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'Marker' })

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
})
  .describe('DescribeTapeArchivesOutput')
  .configure({ ref: 'DescribeTapeArchivesOutput' })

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
})
  .describe('DescribeTapeArchivesInput')
  .configure({ ref: 'DescribeTapeArchivesInput' })

export type DescribeTapeArchivesInput = typeof DescribeTapeArchivesInputSchema.infer

export const TapeRecoveryPointStatusSchema = type('string').configure({
  ref: 'TapeRecoveryPointStatus',
})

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
})
  .describe('Describes a recovery point.')
  .configure({ ref: 'TapeRecoveryPointInfo' })

export type TapeRecoveryPointInfo = typeof TapeRecoveryPointInfoSchema.infer

export const TapeRecoveryPointInfosSchema = type(TapeRecoveryPointInfoSchema)
  .array()
  .configure({ ref: 'TapeRecoveryPointInfos' })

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
})
  .describe('DescribeTapeRecoveryPointsOutput')
  .configure({ ref: 'DescribeTapeRecoveryPointsOutput' })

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
})
  .describe('DescribeTapeRecoveryPointsInput')
  .configure({ ref: 'DescribeTapeRecoveryPointsInput' })

export type DescribeTapeRecoveryPointsInput = typeof DescribeTapeRecoveryPointsInputSchema.infer

export const TapeStatusSchema = type('string').configure({ ref: 'TapeStatus' })

export type TapeStatus = typeof TapeStatusSchema.infer

export const VTLDeviceARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'VTLDeviceARN' })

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
})
  .describe('Describes a virtual tape object.')
  .configure({ ref: 'Tape' })

export type Tape = typeof TapeSchema.infer

export const TapesSchema = type(TapeSchema).array().configure({ ref: 'Tapes' })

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
})
  .describe('DescribeTapesOutput')
  .configure({ ref: 'DescribeTapesOutput' })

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
})
  .describe('DescribeTapesInput')
  .configure({ ref: 'DescribeTapesInput' })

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
}).configure({ ref: 'DescribeUploadBufferOutput' })

export type DescribeUploadBufferOutput = typeof DescribeUploadBufferOutputSchema.infer

export const DescribeUploadBufferInputSchema = type({ GatewayARN: GatewayARNSchema }).configure({
  ref: 'DescribeUploadBufferInput',
})

export type DescribeUploadBufferInput = typeof DescribeUploadBufferInputSchema.infer

export const VTLDeviceTypeSchema = type('string').configure({ ref: 'VTLDeviceType' })

export type VTLDeviceType = typeof VTLDeviceTypeSchema.infer

export const VTLDeviceVendorSchema = type('string').configure({ ref: 'VTLDeviceVendor' })

export type VTLDeviceVendor = typeof VTLDeviceVendorSchema.infer

export const VTLDeviceProductIdentifierSchema = type('string').configure({
  ref: 'VTLDeviceProductIdentifier',
})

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
})
  .describe('Lists iSCSI information about a VTL device.')
  .configure({ ref: 'DeviceiSCSIAttributes' })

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
})
  .describe('Represents a device object associated with a tape gateway.')
  .configure({ ref: 'VTLDevice' })

export type VTLDevice = typeof VTLDeviceSchema.infer

export const VTLDevicesSchema = type(VTLDeviceSchema).array().configure({ ref: 'VTLDevices' })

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
})
  .describe('DescribeVTLDevicesOutput')
  .configure({ ref: 'DescribeVTLDevicesOutput' })

export type DescribeVTLDevicesOutput = typeof DescribeVTLDevicesOutputSchema.infer

export const VTLDeviceARNsSchema = type(VTLDeviceARNSchema)
  .array()
  .configure({ ref: 'VTLDeviceARNs' })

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
})
  .describe('DescribeVTLDevicesInput')
  .configure({ ref: 'DescribeVTLDevicesInput' })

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
})
  .describe('A JSON object containing the following fields:')
  .configure({ ref: 'DescribeWorkingStorageOutput' })

export type DescribeWorkingStorageOutput = typeof DescribeWorkingStorageOutputSchema.infer

export const DescribeWorkingStorageInputSchema = type({ GatewayARN: GatewayARNSchema })
  .describe('A JSON object containing the Amazon Resource Name (ARN) of the gateway.')
  .configure({ ref: 'DescribeWorkingStorageInput' })

export type DescribeWorkingStorageInput = typeof DescribeWorkingStorageInputSchema.infer

export const DetachVolumeOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the volume that was detached.'),
  ),
})
  .describe('AttachVolumeOutput')
  .configure({ ref: 'DetachVolumeOutput' })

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
})
  .describe('AttachVolumeInput')
  .configure({ ref: 'DetachVolumeInput' })

export type DetachVolumeInput = typeof DetachVolumeInputSchema.infer

export const DisableGatewayOutputSchema = type({
  'GatewayARN?': type(GatewayARNSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) of the disabled gateway.'),
  ),
})
  .describe('DisableGatewayOutput')
  .configure({ ref: 'DisableGatewayOutput' })

export type DisableGatewayOutput = typeof DisableGatewayOutputSchema.infer

export const DisableGatewayInputSchema = type({ GatewayARN: GatewayARNSchema })
  .describe('DisableGatewayInput')
  .configure({ ref: 'DisableGatewayInput' })

export type DisableGatewayInput = typeof DisableGatewayInputSchema.infer

export const DisassociateFileSystemOutputSchema = type({
  'FileSystemAssociationARN?': type(FileSystemAssociationARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the deleted file system association.',
    ),
  ),
}).configure({ ref: 'DisassociateFileSystemOutput' })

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
}).configure({ ref: 'DisassociateFileSystemInput' })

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
})
  .describe('JoinDomainOutput')
  .configure({ ref: 'JoinDomainOutput' })

export type JoinDomainOutput = typeof JoinDomainOutputSchema.infer

export const OrganizationalUnitSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'OrganizationalUnit' })

export type OrganizationalUnit = typeof OrganizationalUnitSchema.infer

export const HostSchema = type('string')
  .and(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])(:(\d+))?$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Host' })

export type Host = typeof HostSchema.infer

export const HostsSchema = type(HostSchema).array().configure({ ref: 'Hosts' })

export type Hosts = typeof HostsSchema.infer

export const TimeoutInSecondsSchema = type(
  'number.integer >= 0 & number.integer <= 3600',
).configure({ ref: 'TimeoutInSeconds' })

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
})
  .describe('JoinDomainInput')
  .configure({ ref: 'JoinDomainInput' })

export type JoinDomainInput = typeof JoinDomainInputSchema.infer

export const MinimumNumTapesSchema = type('number.integer >= 1 & number.integer <= 10').configure({
  ref: 'MinimumNumTapes',
})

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
})
  .describe(
    'An automatic tape creation policy consists of automatic tape creation rules where each rule defines when and how to create new tapes. For more information about automatic tape creation, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/GettingStartedCreateTapes.html#CreateTapesAutomatically">Creating Tapes Automatically</a>.',
  )
  .configure({ ref: 'AutomaticTapeCreationRule' })

export type AutomaticTapeCreationRule = typeof AutomaticTapeCreationRuleSchema.infer

export const AutomaticTapeCreationRulesSchema = type(type(AutomaticTapeCreationRuleSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'AutomaticTapeCreationRules' })

export type AutomaticTapeCreationRules = typeof AutomaticTapeCreationRulesSchema.infer

export const AutomaticTapeCreationPolicyInfoSchema = type({
  'AutomaticTapeCreationRules?': type(AutomaticTapeCreationRulesSchema).and(
    type('unknown').describe(
      'An automatic tape creation policy consists of a list of automatic tape creation rules. This returns the rules that determine when and how to automatically create new tapes.',
    ),
  ),
  'GatewayARN?': GatewayARNSchema,
})
  .describe(
    "Information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
  )
  .configure({ ref: 'AutomaticTapeCreationPolicyInfo' })

export type AutomaticTapeCreationPolicyInfo = typeof AutomaticTapeCreationPolicyInfoSchema.infer

export const AutomaticTapeCreationPolicyInfosSchema = type(AutomaticTapeCreationPolicyInfoSchema)
  .array()
  .configure({ ref: 'AutomaticTapeCreationPolicyInfos' })

export type AutomaticTapeCreationPolicyInfos = typeof AutomaticTapeCreationPolicyInfosSchema.infer

export const ListAutomaticTapeCreationPoliciesOutputSchema = type({
  'AutomaticTapeCreationPolicyInfos?': type(AutomaticTapeCreationPolicyInfosSchema).and(
    type('unknown').describe(
      "Gets a listing of information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
    ),
  ),
}).configure({ ref: 'ListAutomaticTapeCreationPoliciesOutput' })

export type ListAutomaticTapeCreationPoliciesOutput =
  typeof ListAutomaticTapeCreationPoliciesOutputSchema.infer

export const ListAutomaticTapeCreationPoliciesInputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).configure({ ref: 'ListAutomaticTapeCreationPoliciesInput' })

export type ListAutomaticTapeCreationPoliciesInput =
  typeof ListAutomaticTapeCreationPoliciesInputSchema.infer

export const FileShareTypeSchema = type("'NFS' | 'SMB'")
  .describe('The type of the file share.')
  .configure({ ref: 'FileShareType' })

export type FileShareType = typeof FileShareTypeSchema.infer

export const FileShareInfoSchema = type({
  'FileShareType?': FileShareTypeSchema,
  'FileShareARN?': FileShareARNSchema,
  'FileShareId?': FileShareIdSchema,
  'FileShareStatus?': FileShareStatusSchema,
  'GatewayARN?': GatewayARNSchema,
})
  .describe('Describes a file share. Only supported S3 File Gateway.')
  .configure({ ref: 'FileShareInfo' })

export type FileShareInfo = typeof FileShareInfoSchema.infer

export const FileShareInfoListSchema = type(FileShareInfoSchema)
  .array()
  .configure({ ref: 'FileShareInfoList' })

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
})
  .describe('ListFileShareOutput')
  .configure({ ref: 'ListFileSharesOutput' })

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
})
  .describe('ListFileShareInput')
  .configure({ ref: 'ListFileSharesInput' })

export type ListFileSharesInput = typeof ListFileSharesInputSchema.infer

export const FileSystemAssociationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
  .configure({ ref: 'FileSystemAssociationId' })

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
})
  .describe(
    'Gets the summary returned by <code>ListFileSystemAssociation</code>, which is a summary of a created file system association.',
  )
  .configure({ ref: 'FileSystemAssociationSummary' })

export type FileSystemAssociationSummary = typeof FileSystemAssociationSummarySchema.infer

export const FileSystemAssociationSummaryListSchema = type(FileSystemAssociationSummarySchema)
  .array()
  .configure({ ref: 'FileSystemAssociationSummaryList' })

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
}).configure({ ref: 'ListFileSystemAssociationsOutput' })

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
}).configure({ ref: 'ListFileSystemAssociationsInput' })

export type ListFileSystemAssociationsInput = typeof ListFileSystemAssociationsInputSchema.infer

export const GatewayOperationalStateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .configure({ ref: 'GatewayOperationalState' })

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
})
  .describe('Describes a gateway object.')
  .configure({ ref: 'GatewayInfo' })

export type GatewayInfo = typeof GatewayInfoSchema.infer

export const GatewaysSchema = type(GatewayInfoSchema).array().configure({ ref: 'Gateways' })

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
}).configure({ ref: 'ListGatewaysOutput' })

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
})
  .describe(
    '<p>A JSON object containing zero or more of the following fields:</p> <ul> <li> <p> <a>ListGatewaysInput$Limit</a> </p> </li> <li> <p> <a>ListGatewaysInput$Marker</a> </p> </li> </ul>',
  )
  .configure({ ref: 'ListGatewaysInput' })

export type ListGatewaysInput = typeof ListGatewaysInputSchema.infer

export const DiskAllocationTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>One of the <code>DiskAllocationType</code> enumeration values that identifies how a local disk is used.</p> <p>Valid Values: <code>UPLOAD_BUFFER</code> | <code>CACHE_STORAGE</code> </p>',
  )
  .configure({ ref: 'DiskAllocationType' })

export type DiskAllocationType = typeof DiskAllocationTypeSchema.infer

export const DiskAttributeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'DiskAttribute' })

export type DiskAttribute = typeof DiskAttributeSchema.infer

export const DiskAttributeListSchema = type(type(DiskAttributeSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .describe('A list of values that represents attributes of a local disk.')
  .configure({ ref: 'DiskAttributeList' })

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
})
  .describe("Represents a gateway's local disk.")
  .configure({ ref: 'Disk' })

export type Disk = typeof DiskSchema.infer

export const DisksSchema = type(DiskSchema).array().configure({ ref: 'Disks' })

export type Disks = typeof DisksSchema.infer

export const ListLocalDisksOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'Disks?': type(DisksSchema).and(
    type('unknown').describe(
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListLocalDisksOutput$Disks</a> </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'ListLocalDisksOutput' })

export type ListLocalDisksOutput = typeof ListLocalDisksOutputSchema.infer

export const ListLocalDisksInputSchema = type({ GatewayARN: GatewayARNSchema })
  .describe('A JSON object containing the Amazon Resource Name (ARN) of the gateway.')
  .configure({ ref: 'ListLocalDisksInput' })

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
})
  .describe('ListTagsForResourceOutput')
  .configure({ ref: 'ListTagsForResourceOutput' })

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
})
  .describe('ListTagsForResourceInput')
  .configure({ ref: 'ListTagsForResourceInput' })

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const PoolStatusSchema = type("'ACTIVE' | 'DELETED'").configure({ ref: 'PoolStatus' })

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
})
  .describe('Describes a custom tape pool.')
  .configure({ ref: 'PoolInfo' })

export type PoolInfo = typeof PoolInfoSchema.infer

export const PoolInfosSchema = type(PoolInfoSchema).array().configure({ ref: 'PoolInfos' })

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
}).configure({ ref: 'ListTapePoolsOutput' })

export type ListTapePoolsOutput = typeof ListTapePoolsOutputSchema.infer

export const PoolARNsSchema = type(PoolARNSchema).array().configure({ ref: 'PoolARNs' })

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
}).configure({ ref: 'ListTapePoolsInput' })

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
})
  .describe('Describes a virtual tape.')
  .configure({ ref: 'TapeInfo' })

export type TapeInfo = typeof TapeInfoSchema.infer

export const TapeInfosSchema = type(TapeInfoSchema)
  .array()
  .describe(
    'An array of <a>TapeInfo</a> objects, where each object describes a single tape. If there are no tapes in the tape library or VTS, then the <code>TapeInfos</code> is an empty array.',
  )
  .configure({ ref: 'TapeInfos' })

export type TapeInfos = typeof TapeInfosSchema.infer

export const ListTapesOutputSchema = type({
  'TapeInfos?': TapeInfosSchema,
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'A string that indicates the position at which to begin returning the next list of tapes. Use the marker in your next request to continue pagination of tapes. If there are no more tapes to list, this element does not appear in the response body.',
    ),
  ),
})
  .describe(
    '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListTapesOutput$Marker</a> </p> </li> <li> <p> <a>ListTapesOutput$VolumeInfos</a> </p> </li> </ul>',
  )
  .configure({ ref: 'ListTapesOutput' })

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
})
  .describe(
    '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListTapesInput$Limit</a> </p> </li> <li> <p> <a>ListTapesInput$Marker</a> </p> </li> <li> <p> <a>ListTapesInput$TapeARNs</a> </p> </li> </ul>',
  )
  .configure({ ref: 'ListTapesInput' })

export type ListTapesInput = typeof ListTapesInputSchema.infer

export const InitiatorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'Initiator' })

export type Initiator = typeof InitiatorSchema.infer

export const InitiatorsSchema = type(InitiatorSchema).array().configure({ ref: 'Initiators' })

export type Initiators = typeof InitiatorsSchema.infer

export const ListVolumeInitiatorsOutputSchema = type({
  'Initiators?': type(InitiatorsSchema).and(
    type('unknown').describe(
      'The host names and port numbers of all iSCSI initiators that are connected to the gateway.',
    ),
  ),
})
  .describe('ListVolumeInitiatorsOutput')
  .configure({ ref: 'ListVolumeInitiatorsOutput' })

export type ListVolumeInitiatorsOutput = typeof ListVolumeInitiatorsOutputSchema.infer

export const ListVolumeInitiatorsInputSchema = type({
  VolumeARN: type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes for the gateway.',
    ),
  ),
})
  .describe('ListVolumeInitiatorsInput')
  .configure({ ref: 'ListVolumeInitiatorsInput' })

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
})
  .describe('Describes a storage volume recovery point object.')
  .configure({ ref: 'VolumeRecoveryPointInfo' })

export type VolumeRecoveryPointInfo = typeof VolumeRecoveryPointInfoSchema.infer

export const VolumeRecoveryPointInfosSchema = type(VolumeRecoveryPointInfoSchema)
  .array()
  .configure({ ref: 'VolumeRecoveryPointInfos' })

export type VolumeRecoveryPointInfos = typeof VolumeRecoveryPointInfosSchema.infer

export const ListVolumeRecoveryPointsOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'VolumeRecoveryPointInfos?': type(VolumeRecoveryPointInfosSchema).and(
    type('unknown').describe('An array of <a>VolumeRecoveryPointInfo</a> objects.'),
  ),
}).configure({ ref: 'ListVolumeRecoveryPointsOutput' })

export type ListVolumeRecoveryPointsOutput = typeof ListVolumeRecoveryPointsOutputSchema.infer

export const ListVolumeRecoveryPointsInputSchema = type({ GatewayARN: GatewayARNSchema }).configure(
  { ref: 'ListVolumeRecoveryPointsInput' },
)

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
})
  .describe('Describes a storage volume object.')
  .configure({ ref: 'VolumeInfo' })

export type VolumeInfo = typeof VolumeInfoSchema.infer

export const VolumeInfosSchema = type(VolumeInfoSchema).array().configure({ ref: 'VolumeInfos' })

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
})
  .describe(
    '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListVolumesOutput$Marker</a> </p> </li> <li> <p> <a>ListVolumesOutput$VolumeInfos</a> </p> </li> </ul>',
  )
  .configure({ ref: 'ListVolumesOutput' })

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
})
  .describe(
    '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListVolumesInput$Limit</a> </p> </li> <li> <p> <a>ListVolumesInput$Marker</a> </p> </li> </ul>',
  )
  .configure({ ref: 'ListVolumesInput' })

export type ListVolumesInput = typeof ListVolumesInputSchema.infer

export const NotificationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    'The randomly generated ID of the notification that was sent. This ID is in UUID format.',
  )
  .configure({ ref: 'NotificationId' })

export type NotificationId = typeof NotificationIdSchema.infer

export const NotifyWhenUploadedOutputSchema = type({
  'FileShareARN?': FileShareARNSchema,
  'NotificationId?': NotificationIdSchema,
}).configure({ ref: 'NotifyWhenUploadedOutput' })

export type NotifyWhenUploadedOutput = typeof NotifyWhenUploadedOutputSchema.infer

export const NotifyWhenUploadedInputSchema = type({ FileShareARN: FileShareARNSchema }).configure({
  ref: 'NotifyWhenUploadedInput',
})

export type NotifyWhenUploadedInput = typeof NotifyWhenUploadedInputSchema.infer

export const RefreshCacheOutputSchema = type({
  'FileShareARN?': FileShareARNSchema,
  'NotificationId?': NotificationIdSchema,
})
  .describe('RefreshCacheOutput')
  .configure({ ref: 'RefreshCacheOutput' })

export type RefreshCacheOutput = typeof RefreshCacheOutputSchema.infer

export const FolderSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const FolderListSchema = type(type(FolderSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'FolderList' })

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
})
  .describe('RefreshCacheInput')
  .configure({ ref: 'RefreshCacheInput' })

export type RefreshCacheInput = typeof RefreshCacheInputSchema.infer

export const RemoveTagsFromResourceOutputSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that the tags were removed from.',
    ),
  ),
})
  .describe('RemoveTagsFromResourceOutput')
  .configure({ ref: 'RemoveTagsFromResourceOutput' })

export type RemoveTagsFromResourceOutput = typeof RemoveTagsFromResourceOutputSchema.infer

export const TagKeysSchema = type(TagKeySchema).array().configure({ ref: 'TagKeys' })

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
})
  .describe('RemoveTagsFromResourceInput')
  .configure({ ref: 'RemoveTagsFromResourceInput' })

export type RemoveTagsFromResourceInput = typeof RemoveTagsFromResourceInputSchema.infer

export const ResetCacheOutputSchema = type({ 'GatewayARN?': GatewayARNSchema }).configure({
  ref: 'ResetCacheOutput',
})

export type ResetCacheOutput = typeof ResetCacheOutputSchema.infer

export const ResetCacheInputSchema = type({ GatewayARN: GatewayARNSchema }).configure({
  ref: 'ResetCacheInput',
})

export type ResetCacheInput = typeof ResetCacheInputSchema.infer

export const RetrieveTapeArchiveOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the retrieved virtual tape.'),
  ),
})
  .describe('RetrieveTapeArchiveOutput')
  .configure({ ref: 'RetrieveTapeArchiveOutput' })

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
})
  .describe('RetrieveTapeArchiveInput')
  .configure({ ref: 'RetrieveTapeArchiveInput' })

export type RetrieveTapeArchiveInput = typeof RetrieveTapeArchiveInputSchema.infer

export const RetrieveTapeRecoveryPointOutputSchema = type({
  'TapeARN?': type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape for which the recovery point was retrieved.',
    ),
  ),
})
  .describe('RetrieveTapeRecoveryPointOutput')
  .configure({ ref: 'RetrieveTapeRecoveryPointOutput' })

export type RetrieveTapeRecoveryPointOutput = typeof RetrieveTapeRecoveryPointOutputSchema.infer

export const RetrieveTapeRecoveryPointInputSchema = type({
  TapeARN: type(TapeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the virtual tape for which you want to retrieve the recovery point.',
    ),
  ),
  GatewayARN: GatewayARNSchema,
})
  .describe('RetrieveTapeRecoveryPointInput')
  .configure({ ref: 'RetrieveTapeRecoveryPointInput' })

export type RetrieveTapeRecoveryPointInput = typeof RetrieveTapeRecoveryPointInputSchema.infer

export const SetLocalConsolePasswordOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).configure({ ref: 'SetLocalConsolePasswordOutput' })

export type SetLocalConsolePasswordOutput = typeof SetLocalConsolePasswordOutputSchema.infer

export const LocalConsolePasswordSchema = type('string')
  .and(/^[ -~]+$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'LocalConsolePassword' })

export type LocalConsolePassword = typeof LocalConsolePasswordSchema.infer

export const SetLocalConsolePasswordInputSchema = type({
  GatewayARN: GatewayARNSchema,
  LocalConsolePassword: type(LocalConsolePasswordSchema).and(
    type('unknown').describe('The password you want to set for your VM local console.'),
  ),
})
  .describe('SetLocalConsolePasswordInput')
  .configure({ ref: 'SetLocalConsolePasswordInput' })

export type SetLocalConsolePasswordInput = typeof SetLocalConsolePasswordInputSchema.infer

export const SetSMBGuestPasswordOutputSchema = type({ 'GatewayARN?': GatewayARNSchema }).configure({
  ref: 'SetSMBGuestPasswordOutput',
})

export type SetSMBGuestPasswordOutput = typeof SetSMBGuestPasswordOutputSchema.infer

export const SMBGuestPasswordSchema = type('string')
  .and(/^[ -~]+$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'SMBGuestPassword' })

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
})
  .describe('SetSMBGuestPasswordInput')
  .configure({ ref: 'SetSMBGuestPasswordInput' })

export type SetSMBGuestPasswordInput = typeof SetSMBGuestPasswordInputSchema.infer

export const ShutdownGatewayOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })
  .describe(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was shut down.',
  )
  .configure({ ref: 'ShutdownGatewayOutput' })

export type ShutdownGatewayOutput = typeof ShutdownGatewayOutputSchema.infer

export const ShutdownGatewayInputSchema = type({ GatewayARN: GatewayARNSchema })
  .describe('A JSON object containing the Amazon Resource Name (ARN) of the gateway to shut down.')
  .configure({ ref: 'ShutdownGatewayInput' })

export type ShutdownGatewayInput = typeof ShutdownGatewayInputSchema.infer

export const StartAvailabilityMonitorTestOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).configure({ ref: 'StartAvailabilityMonitorTestOutput' })

export type StartAvailabilityMonitorTestOutput =
  typeof StartAvailabilityMonitorTestOutputSchema.infer

export const StartAvailabilityMonitorTestInputSchema = type({
  GatewayARN: GatewayARNSchema,
}).configure({ ref: 'StartAvailabilityMonitorTestInput' })

export type StartAvailabilityMonitorTestInput = typeof StartAvailabilityMonitorTestInputSchema.infer

export const StartGatewayOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })
  .describe(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was restarted.',
  )
  .configure({ ref: 'StartGatewayOutput' })

export type StartGatewayOutput = typeof StartGatewayOutputSchema.infer

export const StartGatewayInputSchema = type({ GatewayARN: GatewayARNSchema })
  .describe('A JSON object containing the Amazon Resource Name (ARN) of the gateway to start.')
  .configure({ ref: 'StartGatewayInput' })

export type StartGatewayInput = typeof StartGatewayInputSchema.infer

export const UpdateAutomaticTapeCreationPolicyOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).configure({ ref: 'UpdateAutomaticTapeCreationPolicyOutput' })

export type UpdateAutomaticTapeCreationPolicyOutput =
  typeof UpdateAutomaticTapeCreationPolicyOutputSchema.infer

export const UpdateAutomaticTapeCreationPolicyInputSchema = type({
  AutomaticTapeCreationRules: type(AutomaticTapeCreationRulesSchema).and(
    type('unknown').describe(
      'An automatic tape creation policy consists of a list of automatic tape creation rules. The rules determine when and how to automatically create new tapes.',
    ),
  ),
  GatewayARN: GatewayARNSchema,
}).configure({ ref: 'UpdateAutomaticTapeCreationPolicyInput' })

export type UpdateAutomaticTapeCreationPolicyInput =
  typeof UpdateAutomaticTapeCreationPolicyInputSchema.infer

export const UpdateBandwidthRateLimitOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })
  .describe(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose throttle information was updated.',
  )
  .configure({ ref: 'UpdateBandwidthRateLimitOutput' })

export type UpdateBandwidthRateLimitOutput = typeof UpdateBandwidthRateLimitOutputSchema.infer

export const UpdateBandwidthRateLimitInputSchema = type({
  GatewayARN: GatewayARNSchema,
  'AverageUploadRateLimitInBitsPerSec?': type(BandwidthUploadRateLimitSchema).and(
    type('unknown').describe('The average upload bandwidth rate limit in bits per second.'),
  ),
  'AverageDownloadRateLimitInBitsPerSec?': type(BandwidthDownloadRateLimitSchema).and(
    type('unknown').describe('The average download bandwidth rate limit in bits per second.'),
  ),
})
  .describe(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageDownloadRateLimitInBitsPerSec</a> </p> </li> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageUploadRateLimitInBitsPerSec</a> </p> </li> </ul>',
  )
  .configure({ ref: 'UpdateBandwidthRateLimitInput' })

export type UpdateBandwidthRateLimitInput = typeof UpdateBandwidthRateLimitInputSchema.infer

export const UpdateBandwidthRateLimitScheduleOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).configure({ ref: 'UpdateBandwidthRateLimitScheduleOutput' })

export type UpdateBandwidthRateLimitScheduleOutput =
  typeof UpdateBandwidthRateLimitScheduleOutputSchema.infer

export const UpdateBandwidthRateLimitScheduleInputSchema = type({
  GatewayARN: GatewayARNSchema,
  BandwidthRateLimitIntervals: type(BandwidthRateLimitIntervalsSchema).and(
    type('unknown').describe(
      ' An array containing bandwidth rate limit schedule intervals for a gateway. When no bandwidth rate limit intervals have been scheduled, the array is empty. ',
    ),
  ),
}).configure({ ref: 'UpdateBandwidthRateLimitScheduleInput' })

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
})
  .describe('A JSON object containing the following fields:')
  .configure({ ref: 'UpdateChapCredentialsOutput' })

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
})
  .describe(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateInitiator</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateTarget</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
  )
  .configure({ ref: 'UpdateChapCredentialsInput' })

export type UpdateChapCredentialsInput = typeof UpdateChapCredentialsInputSchema.infer

export const UpdateFileSystemAssociationOutputSchema = type({
  'FileSystemAssociationARN?': type(FileSystemAssociationARNSchema).and(
    type('unknown').describe('The ARN of the updated file system association.'),
  ),
}).configure({ ref: 'UpdateFileSystemAssociationOutput' })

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
}).configure({ ref: 'UpdateFileSystemAssociationInput' })

export type UpdateFileSystemAssociationInput = typeof UpdateFileSystemAssociationInputSchema.infer

export const UpdateGatewayInformationOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
  'GatewayName?': type(StringSchema).and(
    type('unknown').describe('The name you configured for your gateway.'),
  ),
})
  .describe(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
  )
  .configure({ ref: 'UpdateGatewayInformationOutput' })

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
}).configure({ ref: 'UpdateGatewayInformationInput' })

export type UpdateGatewayInformationInput = typeof UpdateGatewayInformationInputSchema.infer

export const UpdateGatewaySoftwareNowOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })
  .describe(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
  )
  .configure({ ref: 'UpdateGatewaySoftwareNowOutput' })

export type UpdateGatewaySoftwareNowOutput = typeof UpdateGatewaySoftwareNowOutputSchema.infer

export const UpdateGatewaySoftwareNowInputSchema = type({ GatewayARN: GatewayARNSchema })
  .describe('A JSON object containing the Amazon Resource Name (ARN) of the gateway to update.')
  .configure({ ref: 'UpdateGatewaySoftwareNowInput' })

export type UpdateGatewaySoftwareNowInput = typeof UpdateGatewaySoftwareNowInputSchema.infer

export const UpdateMaintenanceStartTimeOutputSchema = type({ 'GatewayARN?': GatewayARNSchema })
  .describe(
    'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose maintenance start time is updated.',
  )
  .configure({ ref: 'UpdateMaintenanceStartTimeOutput' })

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
})
  .describe(
    '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfMonth</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfWeek</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$HourOfDay</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$MinuteOfHour</a> </p> </li> </ul>',
  )
  .configure({ ref: 'UpdateMaintenanceStartTimeInput' })

export type UpdateMaintenanceStartTimeInput = typeof UpdateMaintenanceStartTimeInputSchema.infer

export const UpdateNFSFileShareOutputSchema = type({
  'FileShareARN?': type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the updated file share.'),
  ),
})
  .describe('UpdateNFSFileShareOutput')
  .configure({ ref: 'UpdateNFSFileShareOutput' })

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
})
  .describe('UpdateNFSFileShareInput')
  .configure({ ref: 'UpdateNFSFileShareInput' })

export type UpdateNFSFileShareInput = typeof UpdateNFSFileShareInputSchema.infer

export const UpdateSMBFileShareOutputSchema = type({
  'FileShareARN?': type(FileShareARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the updated SMB file share.'),
  ),
})
  .describe('UpdateSMBFileShareOutput')
  .configure({ ref: 'UpdateSMBFileShareOutput' })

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
})
  .describe('UpdateSMBFileShareInput')
  .configure({ ref: 'UpdateSMBFileShareInput' })

export type UpdateSMBFileShareInput = typeof UpdateSMBFileShareInputSchema.infer

export const UpdateSMBFileShareVisibilityOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).configure({ ref: 'UpdateSMBFileShareVisibilityOutput' })

export type UpdateSMBFileShareVisibilityOutput =
  typeof UpdateSMBFileShareVisibilityOutputSchema.infer

export const UpdateSMBFileShareVisibilityInputSchema = type({
  GatewayARN: GatewayARNSchema,
  FileSharesVisible: type(Boolean2Schema).and(
    type('unknown').describe('The shares on this gateway appear when listing shares.'),
  ),
}).configure({ ref: 'UpdateSMBFileShareVisibilityInput' })

export type UpdateSMBFileShareVisibilityInput = typeof UpdateSMBFileShareVisibilityInputSchema.infer

export const UpdateSMBLocalGroupsOutputSchema = type({ 'GatewayARN?': GatewayARNSchema }).configure(
  { ref: 'UpdateSMBLocalGroupsOutput' },
)

export type UpdateSMBLocalGroupsOutput = typeof UpdateSMBLocalGroupsOutputSchema.infer

export const UpdateSMBLocalGroupsInputSchema = type({
  GatewayARN: GatewayARNSchema,
  SMBLocalGroups: type(SMBLocalGroupsSchema).and(
    type('unknown').describe(
      'A list of Active Directory users and groups that you want to grant special permissions for SMB file shares on the gateway.',
    ),
  ),
}).configure({ ref: 'UpdateSMBLocalGroupsInput' })

export type UpdateSMBLocalGroupsInput = typeof UpdateSMBLocalGroupsInputSchema.infer

export const UpdateSMBSecurityStrategyOutputSchema = type({
  'GatewayARN?': GatewayARNSchema,
}).configure({ ref: 'UpdateSMBSecurityStrategyOutput' })

export type UpdateSMBSecurityStrategyOutput = typeof UpdateSMBSecurityStrategyOutputSchema.infer

export const UpdateSMBSecurityStrategyInputSchema = type({
  GatewayARN: GatewayARNSchema,
  SMBSecurityStrategy: type(SMBSecurityStrategySchema).and(
    type('unknown').describe(
      '<p>Specifies the type of security strategy.</p> <p>ClientSpecified: if you use this option, requests are established based on what is negotiated by the client. This option is recommended when you want to maximize compatibility across different clients in your environment. Supported only in S3 File Gateway.</p> <p>MandatorySigning: if you use this option, file gateway only allows connections from SMBv2 or SMBv3 clients that have signing enabled. This option works with SMB clients on Microsoft Windows Vista, Windows Server 2008 or newer.</p> <p>MandatoryEncryption: if you use this option, file gateway only allows connections from SMBv3 clients that have encryption enabled. This option is highly recommended for environments that handle sensitive data. This option works with SMB clients on Microsoft Windows 8, Windows Server 2012 or newer.</p>',
    ),
  ),
}).configure({ ref: 'UpdateSMBSecurityStrategyInput' })

export type UpdateSMBSecurityStrategyInput = typeof UpdateSMBSecurityStrategyInputSchema.infer

export const UpdateSnapshotScheduleOutputSchema = type({
  'VolumeARN?': type(VolumeARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
    ),
  ),
})
  .describe(
    'A JSON object containing the Amazon Resource Name (ARN) of the updated storage volume.',
  )
  .configure({ ref: 'UpdateSnapshotScheduleOutput' })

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
})
  .describe(
    '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateSnapshotScheduleInput$Description</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$RecurrenceInHours</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$StartAt</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$VolumeARN</a> </p> </li> </ul>',
  )
  .configure({ ref: 'UpdateSnapshotScheduleInput' })

export type UpdateSnapshotScheduleInput = typeof UpdateSnapshotScheduleInputSchema.infer

export const UpdateVTLDeviceTypeOutputSchema = type({
  'VTLDeviceARN?': type(VTLDeviceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the medium changer you have selected.',
    ),
  ),
})
  .describe('UpdateVTLDeviceTypeOutput')
  .configure({ ref: 'UpdateVTLDeviceTypeOutput' })

export type UpdateVTLDeviceTypeOutput = typeof UpdateVTLDeviceTypeOutputSchema.infer

export const DeviceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'DeviceType' })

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
}).configure({ ref: 'UpdateVTLDeviceTypeInput' })

export type UpdateVTLDeviceTypeInput = typeof UpdateVTLDeviceTypeInputSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
