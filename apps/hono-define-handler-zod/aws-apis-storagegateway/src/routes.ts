import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GatewayARNSchema = z
  .string()
  .min(50)
  .max(500)
  .meta({
    description:
      'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
  })

export type GatewayARN = z.infer<typeof GatewayARNSchema>

export const ActivateGatewayOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    description:
      '<p>Storage Gateway returns the Amazon Resource Name (ARN) of the activated gateway. It is a string made of information such as your account, gateway name, and Amazon Web Services Region. This ARN is used to reference the gateway in other API operations as well as resource-based authorization.</p> <note> <p>For gateways activated prior to September 02, 2015, the gateway ARN contains the gateway name rather than the gateway ID. Changing the name of the gateway has no effect on the gateway ARN.</p> </note>',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    ],
  })

export type ActivateGatewayOutput = z.infer<typeof ActivateGatewayOutputSchema>

export const ActivationKeySchema = z.string().min(1).max(50)

export type ActivationKey = z.infer<typeof ActivationKeySchema>

export const GatewayNameSchema = z
  .string()
  .regex(/^[ -\.0-\[\]-~]*[!-\.0-\[\]-~][ -\.0-\[\]-~]*$/)
  .min(2)
  .max(255)
  .meta({ description: 'The name you configured for your gateway.' })

export type GatewayName = z.infer<typeof GatewayNameSchema>

export const GatewayTimezoneSchema = z.string().min(3).max(10)

export type GatewayTimezone = z.infer<typeof GatewayTimezoneSchema>

export const RegionIdSchema = z.string().min(1).max(25)

export type RegionId = z.infer<typeof RegionIdSchema>

export const GatewayTypeSchema = z.string().min(2).max(20)

export type GatewayType = z.infer<typeof GatewayTypeSchema>

export const TapeDriveTypeSchema = z.string().min(2).max(50)

export type TapeDriveType = z.infer<typeof TapeDriveTypeSchema>

export const MediumChangerTypeSchema = z.string().min(2).max(50)

export type MediumChangerType = z.infer<typeof MediumChangerTypeSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: "Tag key. The key can't start with aws:." }),
    ),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: 'Value of the tag key.' })),
  })
  .meta({
    description:
      'A key-value pair that helps you manage, filter, and search for your resource. Allowed characters: letters, white space, and numbers, representable in UTF-8, and the following characters: + - = . _ : /.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema)

export type Tags = z.infer<typeof TagsSchema>

export const ActivateGatewayInputSchema = z
  .object({
    ActivationKey: z.intersection(
      ActivationKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>Your gateway activation key. You can obtain the activation key by sending an HTTP GET request with redirects enabled to the gateway IP address (port 80). The redirect URL returned in the response provides you the activation key for your gateway in the query string parameter <code>activationKey</code>. It may also include other activation-related parameters, however, these are merely defaults -- the arguments you pass to the <code>ActivateGateway</code> API call determine the actual configuration of your gateway.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/get-activation-key.html">Getting activation key</a> in the <i>Storage Gateway User Guide</i>.</p>',
        }),
    ),
    GatewayName: z.intersection(
      GatewayNameSchema,
      z.any().meta({ description: 'The name you configured for your gateway.' }),
    ),
    GatewayTimezone: z.intersection(
      GatewayTimezoneSchema,
      z
        .any()
        .meta({
          description:
            'A value that indicates the time zone you want to set for the gateway. The time zone is of the format "GMT-hr:mm" or "GMT+hr:mm". For example, GMT-4:00 indicates the time is 4 hours behind GMT. GMT+2:00 indicates the time is 2 hours ahead of GMT. The time zone is used, for example, for scheduling snapshots and your gateway\'s maintenance schedule.',
        }),
    ),
    GatewayRegion: z.intersection(
      RegionIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A value that indicates the Amazon Web Services Region where you want to store your data. The gateway Amazon Web Services Region specified must be the same Amazon Web Services Region as the Amazon Web Services Region in your <code>Host</code> header in the request. For more information about available Amazon Web Services Regions and endpoints for Storage Gateway, see <a href="https://docs.aws.amazon.com/general/latest/gr/sg.html"> Storage Gateway endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>Valid Values: See <a href="https://docs.aws.amazon.com/general/latest/gr/sg.html"> Storage Gateway endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        }),
    ),
    GatewayType: z
      .intersection(
        GatewayTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that defines the type of gateway to activate. The type specified is critical to all later functions of the gateway and cannot be changed after activation. The default value is <code>CACHED</code>.</p> <p>Valid Values: <code>STORED</code> | <code>CACHED</code> | <code>VTL</code> | <code>VTL_SNOW</code> | <code>FILE_S3</code> | <code>FILE_FSX_SMB</code> </p>',
          }),
      )
      .exactOptional(),
    TapeDriveType: z
      .intersection(
        TapeDriveTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value that indicates the type of tape drive to use for tape gateway. This field is optional.</p> <p>Valid Values: <code>IBM-ULT3580-TD5</code> </p>',
          }),
      )
      .exactOptional(),
    MediumChangerType: z
      .intersection(
        MediumChangerTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value that indicates the type of medium changer to use for tape gateway. This field is optional.</p> <p>Valid Values: <code>STK-L700</code> | <code>AWS-Gateway-VTL</code> | <code>IBM-03584L32-0402</code> </p>',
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
              "<p>A list of up to 50 tags that you can assign to the gateway. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers that can be represented in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256 characters.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>ActivateGatewayInput$ActivationKey</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayName</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayRegion</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayTimezone</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$MediumChangerType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$TapeDriveType</a> </p> </li> </ul>',
  })

export type ActivateGatewayInput = z.infer<typeof ActivateGatewayInputSchema>

export const InvalidGatewayRequestExceptionSchema = z.any()

export type InvalidGatewayRequestException = z.infer<typeof InvalidGatewayRequestExceptionSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const AddCacheOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  })

export type AddCacheOutput = z.infer<typeof AddCacheOutputSchema>

export const DiskIdSchema = z.string().min(1).max(300)

export type DiskId = z.infer<typeof DiskIdSchema>

export const DiskIdsSchema = z.array(DiskIdSchema)

export type DiskIds = z.infer<typeof DiskIdsSchema>

export const AddCacheInputSchema = z.object({
  GatewayARN: GatewayARNSchema,
  DiskIds: z.intersection(
    DiskIdsSchema,
    z
      .any()
      .meta({
        description:
          'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
      }),
  ),
})

export type AddCacheInput = z.infer<typeof AddCacheInputSchema>

export const ResourceARNSchema = z.string().min(50).max(500)

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const AddTagsToResourceOutputSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the resource you want to add tags to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'AddTagsToResourceOutput',
    examples: [
      { ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    ],
  })

export type AddTagsToResourceOutput = z.infer<typeof AddTagsToResourceOutputSchema>

export const AddTagsToResourceInputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the resource you want to add tags to.',
        }),
    ),
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The key-value pair that represents the tag you want to add to the resource. The value can be an empty string.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
    ),
  })
  .meta({ description: 'AddTagsToResourceInput' })

export type AddTagsToResourceInput = z.infer<typeof AddTagsToResourceInputSchema>

export const AddUploadBufferOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  })

export type AddUploadBufferOutput = z.infer<typeof AddUploadBufferOutputSchema>

export const AddUploadBufferInputSchema = z.object({
  GatewayARN: GatewayARNSchema,
  DiskIds: z.intersection(
    DiskIdsSchema,
    z
      .any()
      .meta({
        description:
          'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
      }),
  ),
})

export type AddUploadBufferInput = z.infer<typeof AddUploadBufferInputSchema>

export const AddWorkingStorageOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway for which working storage was configured.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  })

export type AddWorkingStorageOutput = z.infer<typeof AddWorkingStorageOutputSchema>

export const AddWorkingStorageInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    DiskIds: z.intersection(
      DiskIdsSchema,
      z
        .any()
        .meta({
          description:
            'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>AddWorkingStorageInput$DiskIds</a> </p> </li> </ul>',
  })

export type AddWorkingStorageInput = z.infer<typeof AddWorkingStorageInputSchema>

export const TapeARNSchema = z
  .string()
  .regex(/^arn:(aws|aws-cn|aws-us-gov):storagegateway:[a-z\-0-9]+:[0-9]+:tape\/[0-9A-Z]{5,16}$/)
  .min(50)
  .max(500)

export type TapeARN = z.infer<typeof TapeARNSchema>

export const AssignTapePoolOutputSchema = z.object({
  TapeARN: z
    .intersection(
      TapeARNSchema,
      z
        .any()
        .meta({
          description:
            'The unique Amazon Resource Names (ARN) of the virtual tape that was added to the tape pool.',
        }),
    )
    .exactOptional(),
})

export type AssignTapePoolOutput = z.infer<typeof AssignTapePoolOutputSchema>

export const PoolIdSchema = z.string().min(1).max(100)

export type PoolId = z.infer<typeof PoolIdSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const AssignTapePoolInputSchema = z.object({
  TapeARN: z.intersection(
    TapeARNSchema,
    z
      .any()
      .meta({
        description:
          'The unique Amazon Resource Name (ARN) of the virtual tape that you want to add to the tape pool.',
      }),
  ),
  PoolId: z.intersection(
    PoolIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
      }),
  ),
  BypassGovernanceRetention: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Set permissions to bypass governance retention. If the lock type of the archived tape is <code>Governance</code>, the tape's archived age is not older than <code>RetentionLockInDays</code>, and the user does not already have <code>BypassGovernanceRetention</code>, setting this to TRUE enables the user to bypass the retention lock. This parameter is set to true by default for calls from the console.</p> <p>Valid values: <code>TRUE</code> | <code>FALSE</code> </p>",
        }),
    )
    .exactOptional(),
})

export type AssignTapePoolInput = z.infer<typeof AssignTapePoolInputSchema>

export const FileSystemAssociationARNSchema = z.string().min(50).max(500)

export type FileSystemAssociationARN = z.infer<typeof FileSystemAssociationARNSchema>

export const AssociateFileSystemOutputSchema = z.object({
  FileSystemAssociationARN: z
    .intersection(
      FileSystemAssociationARNSchema,
      z.any().meta({ description: 'The ARN of the newly created file system association.' }),
    )
    .exactOptional(),
})

export type AssociateFileSystemOutput = z.infer<typeof AssociateFileSystemOutputSchema>

export const DomainUserNameSchema = z
  .string()
  .regex(/^\w[\w\.\- ]*$/)
  .min(1)
  .max(1024)

export type DomainUserName = z.infer<typeof DomainUserNameSchema>

export const DomainUserPasswordSchema = z
  .string()
  .regex(/^[ -~]+$/)
  .min(1)
  .max(1024)

export type DomainUserPassword = z.infer<typeof DomainUserPasswordSchema>

export const ClientTokenSchema = z.string().min(5).max(100)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const FileSystemLocationARNSchema = z.string().min(8).max(512)

export type FileSystemLocationARN = z.infer<typeof FileSystemLocationARNSchema>

export const AuditDestinationARNSchema = z.string().max(1024)

export type AuditDestinationARN = z.infer<typeof AuditDestinationARNSchema>

export const CacheStaleTimeoutInSecondsSchema = z.int()

export type CacheStaleTimeoutInSeconds = z.infer<typeof CacheStaleTimeoutInSecondsSchema>

export const CacheAttributesSchema = z
  .object({
    CacheStaleTimeoutInSeconds: z
      .intersection(
        CacheStaleTimeoutInSecondsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Refreshes a file share's cache by using Time To Live (TTL). TTL is the length of time since the last refresh after which access to the directory would cause the file gateway to first refresh that directory's contents from the Amazon S3 bucket or Amazon FSx file system. The TTL duration is in seconds.</p> <p>Valid Values:0, 300 to 2,592,000 seconds (5 minutes to 30 days)</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The refresh cache information for the file share or FSx file systems.' })

export type CacheAttributes = z.infer<typeof CacheAttributesSchema>

export const IPV4AddressSchema = z
  .string()
  .regex(/^((25[0-5]|(2[0-4]|1[0-9]|[1-9]|)[0-9])(\.(?!$)|$)){4}/)
  .min(7)
  .max(15)

export type IPV4Address = z.infer<typeof IPV4AddressSchema>

export const IpAddressListSchema = z.array(IPV4AddressSchema).min(0).max(1)

export type IpAddressList = z.infer<typeof IpAddressListSchema>

export const EndpointNetworkConfigurationSchema = z
  .object({
    IpAddresses: z
      .intersection(
        IpAddressListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of gateway IP addresses on which the associated Amazon FSx file system is available.</p> <note> <p>If multiple file systems are associated with this gateway, this field is required.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies network configuration information for the gateway associated with the Amazon FSx file system.',
  })

export type EndpointNetworkConfiguration = z.infer<typeof EndpointNetworkConfigurationSchema>

export const AssociateFileSystemInputSchema = z.object({
  UserName: z.intersection(
    DomainUserNameSchema,
    z
      .any()
      .meta({
        description:
          'The user name of the user credential that has permission to access the root share D$ of the Amazon FSx file system. The user account must belong to the Amazon FSx delegated admin user group.',
      }),
  ),
  Password: z.intersection(
    DomainUserPasswordSchema,
    z.any().meta({ description: 'The password of the user credential.' }),
  ),
  ClientToken: z.intersection(
    ClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'A unique string value that you supply that is used by the FSx File Gateway to ensure idempotent file system association creation.',
      }),
  ),
  GatewayARN: GatewayARNSchema,
  LocationARN: z.intersection(
    FileSystemLocationARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Amazon FSx file system to associate with the FSx File Gateway.',
      }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of up to 50 tags that can be assigned to the file system association. Each tag is a key-value pair.',
        }),
    )
    .exactOptional(),
  AuditDestinationARN: z
    .intersection(
      AuditDestinationARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the storage used for the audit logs.',
        }),
    )
    .exactOptional(),
  CacheAttributes: CacheAttributesSchema.exactOptional(),
  EndpointNetworkConfiguration: z
    .intersection(
      EndpointNetworkConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the network configuration information for the gateway associated with the Amazon FSx file system.</p> <note> <p>If multiple file systems are associated with this gateway, this parameter's <code>IpAddresses</code> field is required.</p> </note>",
        }),
    )
    .exactOptional(),
})

export type AssociateFileSystemInput = z.infer<typeof AssociateFileSystemInputSchema>

export const VolumeARNSchema = z.string().min(50).max(500)

export type VolumeARN = z.infer<typeof VolumeARNSchema>

export const TargetARNSchema = z.string().min(50).max(800)

export type TargetARN = z.infer<typeof TargetARNSchema>

export const AttachVolumeOutputSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the volume that was attached to the gateway.',
          }),
      )
      .exactOptional(),
    TargetARN: z
      .intersection(
        TargetARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name for the initiator that was used to connect to the target.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'AttachVolumeOutput' })

export type AttachVolumeOutput = z.infer<typeof AttachVolumeOutputSchema>

export const TargetNameSchema = z
  .string()
  .regex(/^[-\.;a-z0-9]+$/)
  .min(1)
  .max(200)

export type TargetName = z.infer<typeof TargetNameSchema>

export const NetworkInterfaceIdSchema = z
  .string()
  .regex(/\A(25[0-5]|2[0-4]\d|[0-1]?\d?\d)(\.(25[0-5]|2[0-4]\d|[0-1]?\d?\d)){3}\z/)

export type NetworkInterfaceId = z.infer<typeof NetworkInterfaceIdSchema>

export const AttachVolumeInputSchema = z
  .object({
    GatewayARN: z.intersection(
      GatewayARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the gateway that you want to attach the volume to.',
        }),
    ),
    TargetName: z
      .intersection(
        TargetNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
          }),
      )
      .exactOptional(),
    VolumeARN: z.intersection(
      VolumeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the volume to attach to the specified gateway.',
        }),
    ),
    NetworkInterfaceId: z.intersection(
      NetworkInterfaceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
        }),
    ),
    DiskId: z
      .intersection(
        DiskIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique device ID or other distinguishing data that identifies the local disk used to create the volume. This value is only required when you are attaching a stored volume.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'AttachVolumeInput' })

export type AttachVolumeInput = z.infer<typeof AttachVolumeInputSchema>

export const CancelArchivalOutputSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the virtual tape for which archiving was canceled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'CancelArchivalOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/AMZN01A2A4' }],
  })

export type CancelArchivalOutput = z.infer<typeof CancelArchivalOutputSchema>

export const CancelArchivalInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    TapeARN: z.intersection(
      TapeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the virtual tape you want to cancel archiving for.',
        }),
    ),
  })
  .meta({ description: 'CancelArchivalInput' })

export type CancelArchivalInput = z.infer<typeof CancelArchivalInputSchema>

export const CancelRetrievalOutputSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the virtual tape for which retrieval was canceled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'CancelRetrievalOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/AMZN01A2A4' }],
  })

export type CancelRetrievalOutput = z.infer<typeof CancelRetrievalOutputSchema>

export const CancelRetrievalInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    TapeARN: z.intersection(
      TapeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the virtual tape you want to cancel retrieval for.',
        }),
    ),
  })
  .meta({ description: 'CancelRetrievalInput' })

export type CancelRetrievalInput = z.infer<typeof CancelRetrievalInputSchema>

export const CreateCachediSCSIVolumeOutputSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the configured volume.' }),
      )
      .exactOptional(),
    TargetARN: z
      .intersection(
        TargetARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name that initiators can use to connect to the target.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  })

export type CreateCachediSCSIVolumeOutput = z.infer<typeof CreateCachediSCSIVolumeOutputSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const SnapshotIdSchema = z.string().regex(/\Asnap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})\z/)

export type SnapshotId = z.infer<typeof SnapshotIdSchema>

export const Boolean2Schema = z.boolean()

export type Boolean2 = z.infer<typeof Boolean2Schema>

export const KMSKeySchema = z
  .string()
  .regex(
    /(^arn:(aws|aws-cn|aws-us-gov):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\/(\S+)$)|(^alias\/(\S+)$)/,
  )
  .min(7)
  .max(2048)
  .meta({
    description:
      'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
  })

export type KMSKey = z.infer<typeof KMSKeySchema>

export const CreateCachediSCSIVolumeInputSchema = z.object({
  GatewayARN: GatewayARNSchema,
  VolumeSizeInBytes: z.intersection(
    LongSchema,
    z.any().meta({ description: 'The size of the volume in bytes.' }),
  ),
  SnapshotId: z
    .intersection(
      SnapshotIdSchema,
      z
        .any()
        .meta({
          description:
            'The snapshot ID (e.g. "snap-1122aabb") of the snapshot to restore as the new cached volume. Specify this field if you want to create the iSCSI storage volume from a snapshot; otherwise, do not include this field. To list snapshots for your account use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.',
        }),
    )
    .exactOptional(),
  TargetName: z.intersection(
    TargetNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
      }),
  ),
  SourceVolumeARN: z
    .intersection(
      VolumeARNSchema,
      z
        .any()
        .meta({
          description:
            "The ARN for an existing volume. Specifying this ARN makes the new volume into an exact copy of the specified existing volume's latest recovery point. The <code>VolumeSizeInBytes</code> value for this new volume must be equal to or larger than the size of the existing volume, in bytes.",
        }),
    )
    .exactOptional(),
  NetworkInterfaceId: z.intersection(
    NetworkInterfaceIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
      }),
  ),
  ClientToken: z.intersection(
    ClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier that you use to retry a request. If you retry a request, use the same <code>ClientToken</code> you specified in the initial request.',
      }),
  ),
  KMSEncrypted: z
    .intersection(
      Boolean2Schema,
      z
        .any()
        .meta({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
    )
    .exactOptional(),
  KMSKey: z
    .intersection(
      KMSKeySchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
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
            "<p>A list of up to 50 tags that you can assign to a cached volume. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers that you can represent in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256 characters.</p> </note>",
        }),
    )
    .exactOptional(),
})

export type CreateCachediSCSIVolumeInput = z.infer<typeof CreateCachediSCSIVolumeInputSchema>

export const FileShareARNSchema = z
  .string()
  .min(50)
  .max(500)
  .meta({ description: 'The Amazon Resource Name (ARN) of the file share.' })

export type FileShareARN = z.infer<typeof FileShareARNSchema>

export const CreateNFSFileShareOutputSchema = z
  .object({
    FileShareARN: z
      .intersection(
        FileShareARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the newly created file share.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateNFSFileShareOutput' })

export type CreateNFSFileShareOutput = z.infer<typeof CreateNFSFileShareOutputSchema>

export const PermissionModeSchema = z
  .string()
  .regex(/^[0-7]{4}$/)
  .min(1)
  .max(4)

export type PermissionMode = z.infer<typeof PermissionModeSchema>

export const PermissionIdSchema = z.int().min(0).max(4294967294)

export type PermissionId = z.infer<typeof PermissionIdSchema>

export const NFSFileShareDefaultsSchema = z
  .object({
    FileMode: z
      .intersection(
        PermissionModeSchema,
        z
          .any()
          .meta({
            description:
              'The Unix file mode in the form "nnnn". For example, <code>0666</code> represents the default file mode inside the file share. The default value is <code>0666</code>.',
          }),
      )
      .exactOptional(),
    DirectoryMode: z
      .intersection(
        PermissionModeSchema,
        z
          .any()
          .meta({
            description:
              'The Unix directory mode in the form "nnnn". For example, <code>0666</code> represents the default access mode for all directories inside the file share. The default value is <code>0777</code>.',
          }),
      )
      .exactOptional(),
    GroupId: z
      .intersection(
        PermissionIdSchema,
        z
          .any()
          .meta({
            description:
              'The default group ID for the file share (unless the files have another group ID specified). The default value is <code>nfsnobody</code>.',
          }),
      )
      .exactOptional(),
    OwnerId: z
      .intersection(
        PermissionIdSchema,
        z
          .any()
          .meta({
            description:
              'The default owner ID for files in the file share (unless the files have another owner ID specified). The default value is <code>nfsnobody</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Describes Network File System (NFS) file share default values. Files and folders stored as Amazon S3 objects in S3 buckets don't, by default, have Unix file permissions assigned to them. Upon discovery in an S3 bucket by Storage Gateway, the S3 objects that represent files and folders are assigned these default Unix permissions. This operation is only supported for S3 File Gateways.",
  })

export type NFSFileShareDefaults = z.infer<typeof NFSFileShareDefaultsSchema>

export const RoleSchema = z
  .string()
  .regex(/^arn:(aws|aws-cn|aws-us-gov):iam::([0-9]+):role\/(\S+)$/)
  .min(20)
  .max(2048)
  .meta({
    description:
      'The ARN of the IAM role that an S3 File Gateway assumes when it accesses the underlying storage.',
  })

export type Role = z.infer<typeof RoleSchema>

export const LocationARNSchema = z
  .string()
  .min(16)
  .max(1400)
  .meta({
    description:
      '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
  })

export type LocationARN = z.infer<typeof LocationARNSchema>

export const StorageClassSchema = z.string().min(5).max(50).meta({ description: '<p/>' })

export type StorageClass = z.infer<typeof StorageClassSchema>

export const ObjectACLSchema = z
  .enum([
    'private',
    'public-read',
    'public-read-write',
    'authenticated-read',
    'bucket-owner-read',
    'bucket-owner-full-control',
    'aws-exec-read',
  ])
  .meta({
    description:
      'A value that sets the access control list (ACL) permission for objects in the S3 bucket that an S3 File Gateway puts objects into. The default value is <code>private</code>.',
  })

export type ObjectACL = z.infer<typeof ObjectACLSchema>

export const IPV4AddressCIDRSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/([0-9]|[1-2][0-9]|3[0-2]))?$/,
  )

export type IPV4AddressCIDR = z.infer<typeof IPV4AddressCIDRSchema>

export const FileShareClientListSchema = z
  .array(IPV4AddressCIDRSchema)
  .min(1)
  .max(100)
  .meta({
    description:
      'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
  })

export type FileShareClientList = z.infer<typeof FileShareClientListSchema>

export const SquashSchema = z
  .string()
  .min(5)
  .max(15)
  .meta({
    description:
      '<p>The user mapped to anonymous user. Valid options are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
  })

export type Squash = z.infer<typeof SquashSchema>

export const FileShareNameSchema = z.string().min(1).max(255)

export type FileShareName = z.infer<typeof FileShareNameSchema>

export const NotificationPolicySchema = z
  .string()
  .regex(/^\{[\w\s:\{\}\[\]"]*}$/)
  .min(2)
  .max(100)

export type NotificationPolicy = z.infer<typeof NotificationPolicySchema>

export const DNSHostNameSchema = z
  .string()
  .regex(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])$/)
  .min(1)
  .max(255)

export type DNSHostName = z.infer<typeof DNSHostNameSchema>

export const CreateNFSFileShareInputSchema = z
  .object({
    ClientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique string value that you supply that is used by S3 File Gateway to ensure idempotent file share creation.',
        }),
    ),
    NFSFileShareDefaults: z
      .intersection(
        NFSFileShareDefaultsSchema,
        z.any().meta({ description: 'File share default values. Optional.' }),
      )
      .exactOptional(),
    GatewayARN: z.intersection(
      GatewayARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the S3 File Gateway on which you want to create a file share.',
        }),
    ),
    KMSEncrypted: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          }),
      )
      .exactOptional(),
    Role: z.intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Identity and Access Management (IAM) role that an S3 File Gateway assumes when it accesses the underlying storage.',
        }),
    ),
    LocationARN: z.intersection(
      LocationARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
        }),
    ),
    DefaultStorageClass: z
      .intersection(
        StorageClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          }),
      )
      .exactOptional(),
    ObjectACL: z
      .intersection(
        ObjectACLSchema,
        z
          .any()
          .meta({
            description:
              'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
          }),
      )
      .exactOptional(),
    ClientList: z
      .intersection(
        FileShareClientListSchema,
        z
          .any()
          .meta({
            description:
              'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
          }),
      )
      .exactOptional(),
    Squash: z
      .intersection(
        SquashSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that maps a user to anonymous user.</p> <p>Valid values are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ReadOnly: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    GuessMIMETypeEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    RequesterPays: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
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
              "<p>A list of up to 50 tags that can be assigned to the NFS file share. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          }),
      )
      .exactOptional(),
    FileShareName: z
      .intersection(
        FileShareNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          }),
      )
      .exactOptional(),
    CacheAttributes: z
      .intersection(
        CacheAttributesSchema,
        z.any().meta({ description: 'Specifies refresh cache information for the file share.' }),
      )
      .exactOptional(),
    NotificationPolicy: z
      .intersection(
        NotificationPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          }),
      )
      .exactOptional(),
    VPCEndpointDNSName: z
      .intersection(
        DNSHostNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the DNS name for the VPC endpoint that the NFS file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          }),
      )
      .exactOptional(),
    BucketRegion: z
      .intersection(
        RegionIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Region of the S3 bucket where the NFS file share stores files.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          }),
      )
      .exactOptional(),
    AuditDestinationARN: z
      .intersection(
        AuditDestinationARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateNFSFileShareInput' })

export type CreateNFSFileShareInput = z.infer<typeof CreateNFSFileShareInputSchema>

export const CreateSMBFileShareOutputSchema = z
  .object({
    FileShareARN: z
      .intersection(
        FileShareARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the newly created file share.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateSMBFileShareOutput' })

export type CreateSMBFileShareOutput = z.infer<typeof CreateSMBFileShareOutputSchema>

export const UserListUserSchema = z.string().min(1).max(64)

export type UserListUser = z.infer<typeof UserListUserSchema>

export const UserListSchema = z.array(UserListUserSchema).min(0).max(100)

export type UserList = z.infer<typeof UserListSchema>

export const AuthenticationSchema = z
  .string()
  .min(5)
  .max(15)
  .meta({
    description:
      '<p>The authentication method of the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>',
  })

export type Authentication = z.infer<typeof AuthenticationSchema>

export const CaseSensitivitySchema = z.enum(['ClientSpecified', 'CaseSensitive'])

export type CaseSensitivity = z.infer<typeof CaseSensitivitySchema>

export const CreateSMBFileShareInputSchema = z
  .object({
    ClientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique string value that you supply that is used by S3 File Gateway to ensure idempotent file share creation.',
        }),
    ),
    GatewayARN: z.intersection(
      GatewayARNSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the S3 File Gateway on which you want to create a file share.',
        }),
    ),
    KMSEncrypted: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          }),
      )
      .exactOptional(),
    Role: z.intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Identity and Access Management (IAM) role that an S3 File Gateway assumes when it accesses the underlying storage.',
        }),
    ),
    LocationARN: z.intersection(
      LocationARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
        }),
    ),
    DefaultStorageClass: z
      .intersection(
        StorageClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          }),
      )
      .exactOptional(),
    ObjectACL: z
      .intersection(
        ObjectACLSchema,
        z
          .any()
          .meta({
            description:
              'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
          }),
      )
      .exactOptional(),
    ReadOnly: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    GuessMIMETypeEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    RequesterPays: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    SMBACLEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Set this value to <code>true</code> to enable access control list (ACL) on the SMB file share. Set it to <code>false</code> to map file and directory permissions to the POSIX permissions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    AccessBasedEnumeration: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              'The files and folders on this share will only be visible to users with read access.',
          }),
      )
      .exactOptional(),
    AdminUserList: z
      .intersection(
        UserListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of users or groups in the Active Directory that will be granted administrator privileges on the file share. These users can do all file operations as the super-user. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>.</p> <important> <p>Use this option very carefully, because any user in this list can do anything they like on the file share, regardless of file permissions.</p> </important>',
          }),
      )
      .exactOptional(),
    ValidUserList: z
      .intersection(
        UserListSchema,
        z
          .any()
          .meta({
            description:
              'A list of users or groups in the Active Directory that are allowed to access the file <a href=""/> share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          }),
      )
      .exactOptional(),
    InvalidUserList: z
      .intersection(
        UserListSchema,
        z
          .any()
          .meta({
            description:
              'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          }),
      )
      .exactOptional(),
    AuditDestinationARN: z
      .intersection(
        AuditDestinationARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
          }),
      )
      .exactOptional(),
    Authentication: z
      .intersection(
        AuthenticationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The authentication method that users use to access the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>',
          }),
      )
      .exactOptional(),
    CaseSensitivity: z
      .intersection(
        CaseSensitivitySchema,
        z
          .any()
          .meta({
            description:
              'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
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
              "<p>A list of up to 50 tags that can be assigned to the NFS file share. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          }),
      )
      .exactOptional(),
    FileShareName: z
      .intersection(
        FileShareNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          }),
      )
      .exactOptional(),
    CacheAttributes: z
      .intersection(
        CacheAttributesSchema,
        z.any().meta({ description: 'Specifies refresh cache information for the file share.' }),
      )
      .exactOptional(),
    NotificationPolicy: z
      .intersection(
        NotificationPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          }),
      )
      .exactOptional(),
    VPCEndpointDNSName: z
      .intersection(
        DNSHostNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the DNS name for the VPC endpoint that the SMB file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          }),
      )
      .exactOptional(),
    BucketRegion: z
      .intersection(
        RegionIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Region of the S3 bucket where the SMB file share stores files.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          }),
      )
      .exactOptional(),
    OplocksEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateSMBFileShareInput' })

export type CreateSMBFileShareInput = z.infer<typeof CreateSMBFileShareInputSchema>

export const CreateSnapshotOutputSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the volume of which the snapshot was taken.',
          }),
      )
      .exactOptional(),
    SnapshotId: z
      .intersection(
        SnapshotIdSchema,
        z
          .any()
          .meta({
            description:
              'The snapshot ID that is used to refer to the snapshot in future operations such as describing snapshots (Amazon Elastic Compute Cloud API <code>DescribeSnapshots</code>) or creating a volume from a snapshot (<a>CreateStorediSCSIVolume</a>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        SnapshotId: 'snap-78e22663',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  })

export type CreateSnapshotOutput = z.infer<typeof CreateSnapshotOutputSchema>

export const SnapshotDescriptionSchema = z.string().min(1).max(255)

export type SnapshotDescription = z.infer<typeof SnapshotDescriptionSchema>

export const CreateSnapshotInputSchema = z
  .object({
    VolumeARN: z.intersection(
      VolumeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
        }),
    ),
    SnapshotDescription: z.intersection(
      SnapshotDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'Textual description of the snapshot that appears in the Amazon EC2 console, Elastic Block Store snapshots panel in the <b>Description</b> field, and in the Storage Gateway snapshot <b>Details</b> pane, <b>Description</b> field.',
        }),
    ),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateSnapshotInput$SnapshotDescription</a> </p> </li> <li> <p> <a>CreateSnapshotInput$VolumeARN</a> </p> </li> </ul>',
  })

export type CreateSnapshotInput = z.infer<typeof CreateSnapshotInputSchema>

export const ServiceUnavailableErrorSchema = z.any()

export type ServiceUnavailableError = z.infer<typeof ServiceUnavailableErrorSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const CreateSnapshotFromVolumeRecoveryPointOutputSchema = z
  .object({
    SnapshotId: z
      .intersection(SnapshotIdSchema, z.any().meta({ description: 'The ID of the snapshot.' }))
      .exactOptional(),
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
          }),
      )
      .exactOptional(),
    VolumeRecoveryPointTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time the volume was created from the recovery point.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        SnapshotId: 'snap-78e22663',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
        VolumeRecoveryPointTime: '2017-06-30T10:10:10.000Z',
      },
    ],
  })

export type CreateSnapshotFromVolumeRecoveryPointOutput = z.infer<
  typeof CreateSnapshotFromVolumeRecoveryPointOutputSchema
>

export const CreateSnapshotFromVolumeRecoveryPointInputSchema = z.object({
  VolumeARN: z.intersection(
    VolumeARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
      }),
  ),
  SnapshotDescription: z.intersection(
    SnapshotDescriptionSchema,
    z
      .any()
      .meta({
        description:
          'Textual description of the snapshot that appears in the Amazon EC2 console, Elastic Block Store snapshots panel in the <b>Description</b> field, and in the Storage Gateway snapshot <b>Details</b> pane, <b>Description</b> field.',
      }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
    )
    .exactOptional(),
})

export type CreateSnapshotFromVolumeRecoveryPointInput = z.infer<
  typeof CreateSnapshotFromVolumeRecoveryPointInputSchema
>

export const CreateStorediSCSIVolumeOutputSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the configured volume.' }),
      )
      .exactOptional(),
    VolumeSizeInBytes: z
      .intersection(LongSchema, z.any().meta({ description: 'The size of the volume in bytes.' }))
      .exactOptional(),
    TargetARN: z
      .intersection(
        TargetARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name that initiators can use to connect to the target.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateStorediSCSIVolumeOutput = z.infer<typeof CreateStorediSCSIVolumeOutputSchema>

export const CreateStorediSCSIVolumeInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    DiskId: z.intersection(
      DiskIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the gateway local disk that is configured as a stored volume. Use <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/API_ListLocalDisks.html">ListLocalDisks</a> to list disk IDs for a gateway.',
        }),
    ),
    SnapshotId: z
      .intersection(
        SnapshotIdSchema,
        z
          .any()
          .meta({
            description:
              'The snapshot ID (e.g., "snap-1122aabb") of the snapshot to restore as the new stored volume. Specify this field if you want to create the iSCSI storage volume from a snapshot; otherwise, do not include this field. To list snapshots for your account use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.',
          }),
      )
      .exactOptional(),
    PreserveExistingData: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Set to <code>true</code> if you want to preserve the data on the local disk. Otherwise, set to <code>false</code> to create an empty volume.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
    ),
    TargetName: z.intersection(
      TargetNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
        }),
    ),
    NetworkInterfaceId: z.intersection(
      NetworkInterfaceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
        }),
    ),
    KMSEncrypted: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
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
              "<p>A list of up to 50 tags that can be assigned to a stored volume. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateStorediSCSIVolumeInput$DiskId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$NetworkInterfaceId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$PreserveExistingData</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$SnapshotId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$TargetName</a> </p> </li> </ul>',
  })

export type CreateStorediSCSIVolumeInput = z.infer<typeof CreateStorediSCSIVolumeInputSchema>

export const PoolARNSchema = z.string().min(50).max(500)

export type PoolARN = z.infer<typeof PoolARNSchema>

export const CreateTapePoolOutputSchema = z.object({
  PoolARN: z
    .intersection(
      PoolARNSchema,
      z
        .any()
        .meta({
          description:
            'The unique Amazon Resource Name (ARN) that represents the custom tape pool. Use the <a>ListTapePools</a> operation to return a list of tape pools for your account and Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
})

export type CreateTapePoolOutput = z.infer<typeof CreateTapePoolOutputSchema>

export const PoolNameSchema = z
  .string()
  .regex(/^[ -\.0-\[\]-~]*[!-\.0-\[\]-~][ -\.0-\[\]-~]*$/)
  .min(1)
  .max(100)

export type PoolName = z.infer<typeof PoolNameSchema>

export const TapeStorageClassSchema = z.enum(['DEEP_ARCHIVE', 'GLACIER'])

export type TapeStorageClass = z.infer<typeof TapeStorageClassSchema>

export const RetentionLockTypeSchema = z.enum(['COMPLIANCE', 'GOVERNANCE', 'NONE'])

export type RetentionLockType = z.infer<typeof RetentionLockTypeSchema>

export const RetentionLockTimeInDaysSchema = z.int().min(0).max(36500)

export type RetentionLockTimeInDays = z.infer<typeof RetentionLockTimeInDaysSchema>

export const CreateTapePoolInputSchema = z.object({
  PoolName: z.intersection(
    PoolNameSchema,
    z.any().meta({ description: 'The name of the new custom tape pool.' }),
  ),
  StorageClass: z.intersection(
    TapeStorageClassSchema,
    z
      .any()
      .meta({
        description:
          'The storage class that is associated with the new custom pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
      }),
  ),
  RetentionLockType: z
    .intersection(
      RetentionLockTypeSchema,
      z
        .any()
        .meta({
          description:
            'Tape retention lock can be configured in two modes. When configured in governance mode, Amazon Web Services accounts with specific IAM permissions are authorized to remove the tape retention lock from archived virtual tapes. When configured in compliance mode, the tape retention lock cannot be removed by any user, including the root Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  RetentionLockTimeInDays: z
    .intersection(
      RetentionLockTimeInDaysSchema,
      z
        .any()
        .meta({
          description:
            'Tape retention lock time is set in days. Tape retention lock can be enabled for up to 100 years (36,500 days).',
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
            "<p>A list of up to 50 tags that can be assigned to tape pool. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
    )
    .exactOptional(),
})

export type CreateTapePoolInput = z.infer<typeof CreateTapePoolInputSchema>

export const CreateTapeWithBarcodeOutputSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z
          .any()
          .meta({
            description:
              'A unique Amazon Resource Name (ARN) that represents the virtual tape that was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'CreateTapeOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST12345' }],
  })

export type CreateTapeWithBarcodeOutput = z.infer<typeof CreateTapeWithBarcodeOutputSchema>

export const TapeSizeSchema = z.int()

export type TapeSize = z.infer<typeof TapeSizeSchema>

export const TapeBarcodeSchema = z
  .string()
  .regex(/^[A-Z0-9]*$/)
  .min(5)
  .max(16)

export type TapeBarcode = z.infer<typeof TapeBarcodeSchema>

export const CreateTapeWithBarcodeInputSchema = z
  .object({
    GatewayARN: z.intersection(
      GatewayARNSchema,
      z
        .any()
        .meta({
          description:
            'The unique Amazon Resource Name (ARN) that represents the gateway to associate the virtual tape with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
        }),
    ),
    TapeSizeInBytes: z.intersection(
      TapeSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The size, in bytes, of the virtual tape that you want to create.</p> <note> <p>The size must be aligned by gigabyte (1024*1024*1024 bytes).</p> </note>',
        }),
    ),
    TapeBarcode: z.intersection(
      TapeBarcodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The barcode that you want to assign to the tape.</p> <note> <p>Barcodes cannot be reused. This includes barcodes used for tapes that have been deleted.</p> </note>',
        }),
    ),
    KMSEncrypted: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          }),
      )
      .exactOptional(),
    PoolId: z
      .intersection(
        PoolIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Deep Archive) that corresponds to the pool.',
          }),
      )
      .exactOptional(),
    Worm: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>TRUE</code> if the tape you are creating is to be configured as a write-once-read-many (WORM) tape.',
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
              "<p>A list of up to 50 tags that can be assigned to a virtual tape that has a barcode. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateTapeWithBarcodeInput' })

export type CreateTapeWithBarcodeInput = z.infer<typeof CreateTapeWithBarcodeInputSchema>

export const TapeARNsSchema = z
  .array(TapeARNSchema)
  .meta({
    description:
      "The Amazon Resource Name (ARN) of each of the tapes you want to list. If you don't specify a tape ARN, the response lists all tapes in both your VTL and VTS.",
  })

export type TapeARNs = z.infer<typeof TapeARNsSchema>

export const CreateTapesOutputSchema = z
  .object({
    TapeARNs: z
      .intersection(
        TapeARNsSchema,
        z
          .any()
          .meta({
            description:
              'A list of unique Amazon Resource Names (ARNs) that represents the virtual tapes that were created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateTapesOutput = z.infer<typeof CreateTapesOutputSchema>

export const NumTapesToCreateSchema = z.int().min(1).max(10)

export type NumTapesToCreate = z.infer<typeof NumTapesToCreateSchema>

export const TapeBarcodePrefixSchema = z
  .string()
  .regex(/^[A-Z]*$/)
  .min(1)
  .max(4)

export type TapeBarcodePrefix = z.infer<typeof TapeBarcodePrefixSchema>

export const CreateTapesInputSchema = z
  .object({
    GatewayARN: z.intersection(
      GatewayARNSchema,
      z
        .any()
        .meta({
          description:
            'The unique Amazon Resource Name (ARN) that represents the gateway to associate the virtual tapes with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
        }),
    ),
    TapeSizeInBytes: z.intersection(
      TapeSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The size, in bytes, of the virtual tapes that you want to create.</p> <note> <p>The size must be aligned by gigabyte (1024*1024*1024 bytes).</p> </note>',
        }),
    ),
    ClientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier that you use to retry a request. If you retry a request, use the same <code>ClientToken</code> you specified in the initial request.</p> <note> <p>Using the same <code>ClientToken</code> prevents creating the tape multiple times.</p> </note>',
        }),
    ),
    NumTapesToCreate: z.intersection(
      NumTapesToCreateSchema,
      z.any().meta({ description: 'The number of virtual tapes that you want to create.' }),
    ),
    TapeBarcodePrefix: z.intersection(
      TapeBarcodePrefixSchema,
      z
        .any()
        .meta({
          description:
            '<p>A prefix that you append to the barcode of the virtual tape you are creating. This prefix makes the barcode unique.</p> <note> <p>The prefix must be 1-4 characters in length and must be one of the uppercase letters from A to Z.</p> </note>',
        }),
    ),
    KMSEncrypted: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          }),
      )
      .exactOptional(),
    PoolId: z
      .intersection(
        PoolIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
          }),
      )
      .exactOptional(),
    Worm: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>TRUE</code> if the tape you are creating is to be configured as a write-once-read-many (WORM) tape.',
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
              "<p>A list of up to 50 tags that can be assigned to a virtual tape. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateTapesInput' })

export type CreateTapesInput = z.infer<typeof CreateTapesInputSchema>

export const DeleteAutomaticTapeCreationPolicyOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
})

export type DeleteAutomaticTapeCreationPolicyOutput = z.infer<
  typeof DeleteAutomaticTapeCreationPolicyOutputSchema
>

export const DeleteAutomaticTapeCreationPolicyInputSchema = z.object({
  GatewayARN: GatewayARNSchema,
})

export type DeleteAutomaticTapeCreationPolicyInput = z.infer<
  typeof DeleteAutomaticTapeCreationPolicyInputSchema
>

export const DeleteBandwidthRateLimitOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose bandwidth rate information was deleted.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  })

export type DeleteBandwidthRateLimitOutput = z.infer<typeof DeleteBandwidthRateLimitOutputSchema>

export const BandwidthTypeSchema = z.string().min(3).max(25)

export type BandwidthType = z.infer<typeof BandwidthTypeSchema>

export const DeleteBandwidthRateLimitInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    BandwidthType: z.intersection(
      BandwidthTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>One of the BandwidthType values that indicates the gateway bandwidth rate limit to delete.</p> <p>Valid Values: <code>UPLOAD</code> | <code>DOWNLOAD</code> | <code>ALL</code> </p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DeleteBandwidthRateLimitInput$BandwidthType</a> </p> </li> </ul>',
  })

export type DeleteBandwidthRateLimitInput = z.infer<typeof DeleteBandwidthRateLimitInputSchema>

export const IqnNameSchema = z
  .string()
  .regex(/[0-9a-z:.-]+/)
  .min(1)
  .max(255)

export type IqnName = z.infer<typeof IqnNameSchema>

export const DeleteChapCredentialsOutputSchema = z
  .object({
    TargetARN: z
      .intersection(
        TargetARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target.' }),
      )
      .exactOptional(),
    InitiatorName: z
      .intersection(
        IqnNameSchema,
        z.any().meta({ description: 'The iSCSI initiator that connects to the target.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        InitiatorName: 'iqn.1991-05.com.microsoft:computername.domain.example.com',
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
      },
    ],
  })

export type DeleteChapCredentialsOutput = z.infer<typeof DeleteChapCredentialsOutputSchema>

export const DeleteChapCredentialsInputSchema = z
  .object({
    TargetARN: z.intersection(
      TargetARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
        }),
    ),
    InitiatorName: z.intersection(
      IqnNameSchema,
      z.any().meta({ description: 'The iSCSI initiator that connects to the target.' }),
    ),
  })
  .meta({
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>DeleteChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>DeleteChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
  })

export type DeleteChapCredentialsInput = z.infer<typeof DeleteChapCredentialsInputSchema>

export const DeleteFileShareOutputSchema = z
  .object({
    FileShareARN: z
      .intersection(
        FileShareARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the deleted file share.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DeleteFileShareOutput' })

export type DeleteFileShareOutput = z.infer<typeof DeleteFileShareOutputSchema>

export const DeleteFileShareInputSchema = z
  .object({
    FileShareARN: z.intersection(
      FileShareARNSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the file share to be deleted.' }),
    ),
    ForceDelete: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>If this value is set to <code>true</code>, the operation deletes a file share immediately and aborts all data uploads to Amazon Web Services. Otherwise, the file share is not deleted until all data is uploaded to Amazon Web Services. This process aborts the data upload process, and the file share enters the <code>FORCE_DELETING</code> status.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DeleteFileShareInput' })

export type DeleteFileShareInput = z.infer<typeof DeleteFileShareInputSchema>

export const DeleteGatewayOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    description: 'A JSON object containing the ID of the deleted gateway.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  })

export type DeleteGatewayOutput = z.infer<typeof DeleteGatewayOutputSchema>

export const DeleteGatewayInputSchema = z
  .object({ GatewayARN: GatewayARNSchema })
  .meta({ description: 'A JSON object containing the ID of the gateway to delete.' })

export type DeleteGatewayInput = z.infer<typeof DeleteGatewayInputSchema>

export const DeleteSnapshotScheduleOutputSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z.any().meta({ description: 'The volume which snapshot schedule was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  })

export type DeleteSnapshotScheduleOutput = z.infer<typeof DeleteSnapshotScheduleOutputSchema>

export const DeleteSnapshotScheduleInputSchema = z.object({
  VolumeARN: z.intersection(
    VolumeARNSchema,
    z.any().meta({ description: 'The volume which snapshot schedule to delete.' }),
  ),
})

export type DeleteSnapshotScheduleInput = z.infer<typeof DeleteSnapshotScheduleInputSchema>

export const DeleteTapeOutputSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the deleted virtual tape.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'DeleteTapeOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST05A2A0' }],
  })

export type DeleteTapeOutput = z.infer<typeof DeleteTapeOutputSchema>

export const DeleteTapeInputSchema = z
  .object({
    GatewayARN: z.intersection(
      GatewayARNSchema,
      z
        .any()
        .meta({
          description:
            'The unique Amazon Resource Name (ARN) of the gateway that the virtual tape to delete is associated with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
        }),
    ),
    TapeARN: z.intersection(
      TapeARNSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the virtual tape to delete.' }),
    ),
    BypassGovernanceRetention: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Set to <code>TRUE</code> to delete an archived tape that belongs to a custom pool with tape retention lock. Only archived tapes with tape retention lock set to <code>governance</code> can be deleted. Archived tapes with tape retention lock set to <code>compliance</code> can't be deleted.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DeleteTapeInput' })

export type DeleteTapeInput = z.infer<typeof DeleteTapeInputSchema>

export const DeleteTapeArchiveOutputSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the virtual tape that was deleted from the virtual tape shelf (VTS).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'DeleteTapeArchiveOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST05A2A0' }],
  })

export type DeleteTapeArchiveOutput = z.infer<typeof DeleteTapeArchiveOutputSchema>

export const DeleteTapeArchiveInputSchema = z
  .object({
    TapeARN: z.intersection(
      TapeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the virtual tape to delete from the virtual tape shelf (VTS).',
        }),
    ),
    BypassGovernanceRetention: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Set to <code>TRUE</code> to delete an archived tape that belongs to a custom pool with tape retention lock. Only archived tapes with tape retention lock set to <code>governance</code> can be deleted. Archived tapes with tape retention lock set to <code>compliance</code> can't be deleted.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DeleteTapeArchiveInput' })

export type DeleteTapeArchiveInput = z.infer<typeof DeleteTapeArchiveInputSchema>

export const DeleteTapePoolOutputSchema = z.object({
  PoolARN: z
    .intersection(
      PoolARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the custom tape pool being deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteTapePoolOutput = z.infer<typeof DeleteTapePoolOutputSchema>

export const DeleteTapePoolInputSchema = z.object({
  PoolARN: z.intersection(
    PoolARNSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the custom tape pool to delete.' }),
  ),
})

export type DeleteTapePoolInput = z.infer<typeof DeleteTapePoolInputSchema>

export const DeleteVolumeOutputSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the storage volume that was deleted. It is the same ARN you provided in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the storage volume that was deleted.',
    examples: [
      {
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  })

export type DeleteVolumeOutput = z.infer<typeof DeleteVolumeOutputSchema>

export const DeleteVolumeInputSchema = z
  .object({
    VolumeARN: z.intersection(
      VolumeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
        }),
    ),
  })
  .meta({
    description: 'A JSON object containing the <a>DeleteVolumeInput$VolumeARN</a> to delete.',
  })

export type DeleteVolumeInput = z.infer<typeof DeleteVolumeInputSchema>

export const AvailabilityMonitorTestStatusSchema = z.enum(['COMPLETE', 'FAILED', 'PENDING'])

export type AvailabilityMonitorTestStatus = z.infer<typeof AvailabilityMonitorTestStatusSchema>

export const TimeSchema = z.iso.datetime({ offset: true })

export type Time = z.infer<typeof TimeSchema>

export const DescribeAvailabilityMonitorTestOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
  Status: z
    .intersection(
      AvailabilityMonitorTestStatusSchema,
      z
        .any()
        .meta({
          description:
            "The status of the high availability monitoring test. If a test hasn't been performed, the value of this field is null.",
        }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            "The time the high availability monitoring test was started. If a test hasn't been performed, the value of this field is null.",
        }),
    )
    .exactOptional(),
})

export type DescribeAvailabilityMonitorTestOutput = z.infer<
  typeof DescribeAvailabilityMonitorTestOutputSchema
>

export const DescribeAvailabilityMonitorTestInputSchema = z.object({ GatewayARN: GatewayARNSchema })

export type DescribeAvailabilityMonitorTestInput = z.infer<
  typeof DescribeAvailabilityMonitorTestInputSchema
>

export const BandwidthUploadRateLimitSchema = z.int().min(51200)

export type BandwidthUploadRateLimit = z.infer<typeof BandwidthUploadRateLimitSchema>

export const BandwidthDownloadRateLimitSchema = z.int().min(102400)

export type BandwidthDownloadRateLimit = z.infer<typeof BandwidthDownloadRateLimitSchema>

export const DescribeBandwidthRateLimitOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    AverageUploadRateLimitInBitsPerSec: z
      .intersection(
        BandwidthUploadRateLimitSchema,
        z
          .any()
          .meta({
            description:
              'The average upload bandwidth rate limit in bits per second. This field does not appear in the response if the upload rate limit is not set.',
          }),
      )
      .exactOptional(),
    AverageDownloadRateLimitInBitsPerSec: z
      .intersection(
        BandwidthDownloadRateLimitSchema,
        z
          .any()
          .meta({
            description:
              'The average download bandwidth rate limit in bits per second. This field does not appear in the response if the download rate limit is not set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        AverageDownloadRateLimitInBitsPerSec: 204800,
        AverageUploadRateLimitInBitsPerSec: 102400,
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      },
    ],
  })

export type DescribeBandwidthRateLimitOutput = z.infer<
  typeof DescribeBandwidthRateLimitOutputSchema
>

export const DescribeBandwidthRateLimitInputSchema = z
  .object({ GatewayARN: GatewayARNSchema })
  .meta({ description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.' })

export type DescribeBandwidthRateLimitInput = z.infer<typeof DescribeBandwidthRateLimitInputSchema>

export const HourOfDaySchema = z.int().min(0).max(23)

export type HourOfDay = z.infer<typeof HourOfDaySchema>

export const MinuteOfHourSchema = z.int().min(0).max(59)

export type MinuteOfHour = z.infer<typeof MinuteOfHourSchema>

export const DayOfWeekSchema = z.int().min(0).max(6)

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const DaysOfWeekSchema = z.array(DayOfWeekSchema).min(1).max(7)

export type DaysOfWeek = z.infer<typeof DaysOfWeekSchema>

export const BandwidthRateLimitIntervalSchema = z
  .object({
    StartHourOfDay: z.intersection(
      HourOfDaySchema,
      z
        .any()
        .meta({ description: ' The hour of the day to start the bandwidth rate limit interval. ' }),
    ),
    StartMinuteOfHour: z.intersection(
      MinuteOfHourSchema,
      z
        .any()
        .meta({
          description:
            ' The minute of the hour to start the bandwidth rate limit interval. The interval begins at the start of that minute. To begin an interval exactly at the start of the hour, use the value <code>0</code>. ',
        }),
    ),
    EndHourOfDay: z.intersection(
      HourOfDaySchema,
      z
        .any()
        .meta({ description: ' The hour of the day to end the bandwidth rate limit interval. ' }),
    ),
    EndMinuteOfHour: z.intersection(
      MinuteOfHourSchema,
      z
        .any()
        .meta({
          description:
            '<p> The minute of the hour to end the bandwidth rate limit interval. </p> <important> <p> The bandwidth rate limit interval ends at the end of the minute. To end an interval at the end of an hour, use the value <code>59</code>. </p> </important>',
        }),
    ),
    DaysOfWeek: z.intersection(
      DaysOfWeekSchema,
      z
        .any()
        .meta({
          description:
            ' The days of the week component of the bandwidth rate limit interval, represented as ordinal numbers from 0 to 6, where 0 represents Sunday and 6 represents Saturday. ',
        }),
    ),
    AverageUploadRateLimitInBitsPerSec: z
      .intersection(
        BandwidthUploadRateLimitSchema,
        z
          .any()
          .meta({
            description:
              ' The average upload rate limit component of the bandwidth rate limit interval, in bits per second. This field does not appear in the response if the upload rate limit is not set. ',
          }),
      )
      .exactOptional(),
    AverageDownloadRateLimitInBitsPerSec: z
      .intersection(
        BandwidthDownloadRateLimitSchema,
        z
          .any()
          .meta({
            description:
              ' The average download rate limit component of the bandwidth rate limit interval, in bits per second. This field does not appear in the response if the download rate limit is not set. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes a bandwidth rate limit interval for a gateway. A bandwidth rate limit schedule consists of one or more bandwidth rate limit intervals. A bandwidth rate limit interval defines a period of time on one or more days of the week, during which bandwidth rate limits are specified for uploading, downloading, or both. ',
  })

export type BandwidthRateLimitInterval = z.infer<typeof BandwidthRateLimitIntervalSchema>

export const BandwidthRateLimitIntervalsSchema = z
  .array(BandwidthRateLimitIntervalSchema)
  .min(0)
  .max(20)

export type BandwidthRateLimitIntervals = z.infer<typeof BandwidthRateLimitIntervalsSchema>

export const DescribeBandwidthRateLimitScheduleOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
  BandwidthRateLimitIntervals: z
    .intersection(
      BandwidthRateLimitIntervalsSchema,
      z
        .any()
        .meta({
          description:
            ' An array that contains the bandwidth rate limit intervals for a tape or volume gateway. ',
        }),
    )
    .exactOptional(),
})

export type DescribeBandwidthRateLimitScheduleOutput = z.infer<
  typeof DescribeBandwidthRateLimitScheduleOutputSchema
>

export const DescribeBandwidthRateLimitScheduleInputSchema = z.object({
  GatewayARN: GatewayARNSchema,
})

export type DescribeBandwidthRateLimitScheduleInput = z.infer<
  typeof DescribeBandwidthRateLimitScheduleInputSchema
>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const DescribeCacheOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    DiskIds: z
      .intersection(
        DiskIdsSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
          }),
      )
      .exactOptional(),
    CacheAllocatedInBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The amount of cache in bytes allocated to a gateway.' }),
      )
      .exactOptional(),
    CacheUsedPercentage: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "Percent use of the gateway's cache storage. This metric applies only to the gateway-cached volume setup. The sample is taken at the end of the reporting period.",
          }),
      )
      .exactOptional(),
    CacheDirtyPercentage: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "The file share's contribution to the overall percentage of the gateway's cache that has not been persisted to Amazon Web Services. The sample is taken at the end of the reporting period.",
          }),
      )
      .exactOptional(),
    CacheHitPercentage: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Percent of application read operations from the file shares that are served from cache. The sample is taken at the end of the reporting period.',
          }),
      )
      .exactOptional(),
    CacheMissPercentage: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Percent of application read operations from the file shares that are not served from cache. The sample is taken at the end of the reporting period.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeCacheOutput = z.infer<typeof DescribeCacheOutputSchema>

export const DescribeCacheInputSchema = z.object({ GatewayARN: GatewayARNSchema })

export type DescribeCacheInput = z.infer<typeof DescribeCacheInputSchema>

export const VolumeIdSchema = z.string().min(12).max(30)

export type VolumeId = z.infer<typeof VolumeIdSchema>

export const VolumeTypeSchema = z.string().min(3).max(100)

export type VolumeType = z.infer<typeof VolumeTypeSchema>

export const VolumeStatusSchema = z.string().min(3).max(50)

export type VolumeStatus = z.infer<typeof VolumeStatusSchema>

export const VolumeAttachmentStatusSchema = z.string().min(3).max(50)

export type VolumeAttachmentStatus = z.infer<typeof VolumeAttachmentStatusSchema>

export const DoubleObjectSchema = z.number()

export type DoubleObject = z.infer<typeof DoubleObjectSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const PositiveIntObjectSchema = z.int().min(1)

export type PositiveIntObject = z.infer<typeof PositiveIntObjectSchema>

export const VolumeiSCSIAttributesSchema = z
  .object({
    TargetARN: z
      .intersection(
        TargetARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the volume target.' }),
      )
      .exactOptional(),
    NetworkInterfaceId: z
      .intersection(
        NetworkInterfaceIdSchema,
        z.any().meta({ description: 'The network interface identifier.' }),
      )
      .exactOptional(),
    NetworkInterfacePort: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The port used to communicate with iSCSI targets.' }),
      )
      .exactOptional(),
    LunNumber: z
      .intersection(
        PositiveIntObjectSchema,
        z.any().meta({ description: 'The logical disk number.' }),
      )
      .exactOptional(),
    ChapEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Indicates whether mutual CHAP is enabled for the iSCSI target.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lists iSCSI information about a volume.' })

export type VolumeiSCSIAttributes = z.infer<typeof VolumeiSCSIAttributesSchema>

export const CreatedDateSchema = z.iso.datetime({ offset: true })

export type CreatedDate = z.infer<typeof CreatedDateSchema>

export const VolumeUsedInBytesSchema = z.int()

export type VolumeUsedInBytes = z.infer<typeof VolumeUsedInBytesSchema>

export const CachediSCSIVolumeSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the storage volume.' }),
      )
      .exactOptional(),
    VolumeId: z
      .intersection(
        VolumeIdSchema,
        z.any().meta({ description: 'The unique identifier of the volume, e.g., vol-AE4B946D.' }),
      )
      .exactOptional(),
    VolumeType: z
      .intersection(
        VolumeTypeSchema,
        z
          .any()
          .meta({
            description:
              'One of the VolumeType enumeration values that describes the type of the volume.',
          }),
      )
      .exactOptional(),
    VolumeStatus: z
      .intersection(
        VolumeStatusSchema,
        z
          .any()
          .meta({
            description:
              'One of the VolumeStatus values that indicates the state of the storage volume.',
          }),
      )
      .exactOptional(),
    VolumeAttachmentStatus: z
      .intersection(
        VolumeAttachmentStatusSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether a storage volume is attached to or detached from a gateway. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#attach-detach-volume">Moving your volumes to a different gateway</a>.',
          }),
      )
      .exactOptional(),
    VolumeSizeInBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The size, in bytes, of the volume capacity.' }),
      )
      .exactOptional(),
    VolumeProgress: z
      .intersection(
        DoubleObjectSchema,
        z
          .any()
          .meta({
            description:
              'Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the cached volume is not restoring or bootstrapping.',
          }),
      )
      .exactOptional(),
    SourceSnapshotId: z
      .intersection(
        SnapshotIdSchema,
        z
          .any()
          .meta({
            description:
              'If the cached volume was created from a snapshot, this field contains the snapshot ID used, e.g., snap-78e22663. Otherwise, this field is not included.',
          }),
      )
      .exactOptional(),
    VolumeiSCSIAttributes: z
      .intersection(
        VolumeiSCSIAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        CreatedDateSchema,
        z
          .any()
          .meta({
            description:
              'The date the volume was created. Volumes created prior to March 28, 2017 don’t have this timestamp.',
          }),
      )
      .exactOptional(),
    VolumeUsedInBytes: z
      .intersection(
        VolumeUsedInBytesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The size of the data stored on the volume in bytes. This value is calculated based on the number of blocks that are touched, instead of the actual amount of data written. This value can be useful for sequential write patterns but less accurate for random write patterns. <code>VolumeUsedInBytes</code> is different from the compressed size of the volume, which is the value that is used to calculate your bill.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> <p>If you use a delete tool that overwrites the data on your volume with random data, your usage will not be reduced. This is because the random data is not compressible. If you want to reduce the amount of billed storage on your volume, we recommend overwriting your files with zeros to compress the data to a negligible amount of actual storage.</p> </note>',
          }),
      )
      .exactOptional(),
    KMSKey: KMSKeySchema.exactOptional(),
    TargetName: z
      .intersection(
        TargetNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an iSCSI cached volume.' })

export type CachediSCSIVolume = z.infer<typeof CachediSCSIVolumeSchema>

export const CachediSCSIVolumesSchema = z.array(CachediSCSIVolumeSchema)

export type CachediSCSIVolumes = z.infer<typeof CachediSCSIVolumesSchema>

export const DescribeCachediSCSIVolumesOutputSchema = z
  .object({
    CachediSCSIVolumes: z
      .intersection(
        CachediSCSIVolumesSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects where each object contains metadata about one cached volume.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeCachediSCSIVolumesOutput = z.infer<
  typeof DescribeCachediSCSIVolumesOutputSchema
>

export const VolumeARNsSchema = z.array(VolumeARNSchema)

export type VolumeARNs = z.infer<typeof VolumeARNsSchema>

export const DescribeCachediSCSIVolumesInputSchema = z.object({
  VolumeARNs: z.intersection(
    VolumeARNsSchema,
    z
      .any()
      .meta({
        description:
          'An array of strings where each string represents the Amazon Resource Name (ARN) of a cached volume. All of the specified cached volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.',
      }),
  ),
})

export type DescribeCachediSCSIVolumesInput = z.infer<typeof DescribeCachediSCSIVolumesInputSchema>

export const ChapSecretSchema = z.string().min(1).max(100)

export type ChapSecret = z.infer<typeof ChapSecretSchema>

export const ChapInfoSchema = z
  .object({
    TargetARN: z
      .intersection(
        TargetARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the volume.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
          }),
      )
      .exactOptional(),
    SecretToAuthenticateInitiator: z
      .intersection(
        ChapSecretSchema,
        z
          .any()
          .meta({
            description:
              'The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.',
          }),
      )
      .exactOptional(),
    InitiatorName: z
      .intersection(
        IqnNameSchema,
        z.any().meta({ description: 'The iSCSI initiator that connects to the target.' }),
      )
      .exactOptional(),
    SecretToAuthenticateTarget: z
      .intersection(
        ChapSecretSchema,
        z
          .any()
          .meta({
            description:
              'The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g., Windows client).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes Challenge-Handshake Authentication Protocol (CHAP) information that supports authentication between your gateway and iSCSI initiators.',
  })

export type ChapInfo = z.infer<typeof ChapInfoSchema>

export const ChapCredentialsSchema = z.array(ChapInfoSchema)

export type ChapCredentials = z.infer<typeof ChapCredentialsSchema>

export const DescribeChapCredentialsOutputSchema = z
  .object({
    ChapCredentials: z
      .intersection(
        ChapCredentialsSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of <a>ChapInfo</a> objects that represent CHAP credentials. Each object in the array contains CHAP credential information for one target-initiator pair. If no CHAP credentials are set, an empty array is returned. CHAP credential information is provided in a JSON object with the following fields:</p> <ul> <li> <p> <b>InitiatorName</b>: The iSCSI initiator that connects to the target.</p> </li> <li> <p> <b>SecretToAuthenticateInitiator</b>: The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.</p> </li> <li> <p> <b>SecretToAuthenticateTarget</b>: The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g. Windows client).</p> </li> <li> <p> <b>TargetARN</b>: The Amazon Resource Name (ARN) of the storage volume.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeChapCredentialsOutput = z.infer<typeof DescribeChapCredentialsOutputSchema>

export const DescribeChapCredentialsInputSchema = z
  .object({
    TargetARN: z.intersection(
      TargetARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
        }),
    ),
  })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the iSCSI volume target.',
  })

export type DescribeChapCredentialsInput = z.infer<typeof DescribeChapCredentialsInputSchema>

export const FileSystemAssociationStatusSchema = z.string().min(3).max(50)

export type FileSystemAssociationStatus = z.infer<typeof FileSystemAssociationStatusSchema>

export const FileSystemAssociationSyncErrorCodeSchema = z.string()

export type FileSystemAssociationSyncErrorCode = z.infer<
  typeof FileSystemAssociationSyncErrorCodeSchema
>

export const FileSystemAssociationStatusDetailSchema = z
  .object({
    ErrorCode: z
      .intersection(
        FileSystemAssociationSyncErrorCodeSchema,
        z.any().meta({ description: 'The error code for a given file system association status.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information on file system association status.' })

export type FileSystemAssociationStatusDetail = z.infer<
  typeof FileSystemAssociationStatusDetailSchema
>

export const FileSystemAssociationStatusDetailsSchema = z.array(
  FileSystemAssociationStatusDetailSchema,
)

export type FileSystemAssociationStatusDetails = z.infer<
  typeof FileSystemAssociationStatusDetailsSchema
>

export const FileSystemAssociationInfoSchema = z
  .object({
    FileSystemAssociationARN: z
      .intersection(
        FileSystemAssociationARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the file system association.' }),
      )
      .exactOptional(),
    LocationARN: z
      .intersection(
        FileSystemLocationARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the backend Amazon FSx file system used for storing file data. For information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_FileSystem.html">FileSystem</a> in the <i>Amazon FSx API Reference</i>.',
          }),
      )
      .exactOptional(),
    FileSystemAssociationStatus: z
      .intersection(
        FileSystemAssociationStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the file system association. Valid Values: <code>AVAILABLE</code> | <code>CREATING</code> | <code>DELETING</code> | <code>FORCE_DELETING</code> | <code>UPDATING</code> | <code>ERROR</code> ',
          }),
      )
      .exactOptional(),
    AuditDestinationARN: z
      .intersection(
        AuditDestinationARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the storage used for the audit logs.',
          }),
      )
      .exactOptional(),
    GatewayARN: GatewayARNSchema.exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A list of up to 50 tags assigned to the SMB file share, sorted alphabetically by key name. Each tag is a key-value pair.',
          }),
      )
      .exactOptional(),
    CacheAttributes: CacheAttributesSchema.exactOptional(),
    EndpointNetworkConfiguration: z
      .intersection(
        EndpointNetworkConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies network configuration information for the gateway associated with the Amazon FSx file system.</p> <note> <p>If multiple file systems are associated with this gateway, this parameter's <code>IpAddresses</code> field is required.</p> </note>",
          }),
      )
      .exactOptional(),
    FileSystemAssociationStatusDetails: z
      .intersection(
        FileSystemAssociationStatusDetailsSchema,
        z
          .any()
          .meta({
            description:
              'An array containing the FileSystemAssociationStatusDetail data type, which provides detailed information on file system association status.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the object returned by <code>DescribeFileSystemAssociations</code> that describes a created file system association.',
  })

export type FileSystemAssociationInfo = z.infer<typeof FileSystemAssociationInfoSchema>

export const FileSystemAssociationInfoListSchema = z.array(FileSystemAssociationInfoSchema)

export type FileSystemAssociationInfoList = z.infer<typeof FileSystemAssociationInfoListSchema>

export const DescribeFileSystemAssociationsOutputSchema = z.object({
  FileSystemAssociationInfoList: z
    .intersection(
      FileSystemAssociationInfoListSchema,
      z
        .any()
        .meta({
          description:
            'An array containing the <code>FileSystemAssociationInfo</code> data type of each file system association to be described. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFileSystemAssociationsOutput = z.infer<
  typeof DescribeFileSystemAssociationsOutputSchema
>

export const FileSystemAssociationARNListSchema = z
  .array(FileSystemAssociationARNSchema)
  .min(1)
  .max(10)

export type FileSystemAssociationARNList = z.infer<typeof FileSystemAssociationARNListSchema>

export const DescribeFileSystemAssociationsInputSchema = z.object({
  FileSystemAssociationARNList: z.intersection(
    FileSystemAssociationARNListSchema,
    z
      .any()
      .meta({
        description:
          'An array containing the Amazon Resource Name (ARN) of each file system association to be described.',
      }),
  ),
})

export type DescribeFileSystemAssociationsInput = z.infer<
  typeof DescribeFileSystemAssociationsInputSchema
>

export const GatewayIdSchema = z.string().min(12).max(30)

export type GatewayId = z.infer<typeof GatewayIdSchema>

export const GatewayStateSchema = z.string().min(2).max(25)

export type GatewayState = z.infer<typeof GatewayStateSchema>

export const NetworkInterfaceSchema = z
  .object({
    Ipv4Address: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Internet Protocol version 4 (IPv4) address of the interface.',
          }),
      )
      .exactOptional(),
    MacAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Media Access Control (MAC) address of the interface.</p> <note> <p>This is currently unsupported and will not be returned in output.</p> </note>',
          }),
      )
      .exactOptional(),
    Ipv6Address: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Internet Protocol version 6 (IPv6) address of the interface. <i>Currently not supported</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes a gateway's network interface." })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const GatewayNetworkInterfacesSchema = z.array(NetworkInterfaceSchema)

export type GatewayNetworkInterfaces = z.infer<typeof GatewayNetworkInterfacesSchema>

export const NextUpdateAvailabilityDateSchema = z.string().min(1).max(25)

export type NextUpdateAvailabilityDate = z.infer<typeof NextUpdateAvailabilityDateSchema>

export const LastSoftwareUpdateSchema = z.string().min(1).max(25)

export type LastSoftwareUpdate = z.infer<typeof LastSoftwareUpdateSchema>

export const Ec2InstanceIdSchema = z.string()

export type Ec2InstanceId = z.infer<typeof Ec2InstanceIdSchema>

export const Ec2InstanceRegionSchema = z.string()

export type Ec2InstanceRegion = z.infer<typeof Ec2InstanceRegionSchema>

export const CloudWatchLogGroupARNSchema = z.string().max(562)

export type CloudWatchLogGroupARN = z.infer<typeof CloudWatchLogGroupARNSchema>

export const HostEnvironmentSchema = z.enum([
  'VMWARE',
  'HYPER-V',
  'EC2',
  'KVM',
  'OTHER',
  'SNOWBALL',
])

export type HostEnvironment = z.infer<typeof HostEnvironmentSchema>

export const EndpointTypeSchema = z.string().min(4).max(8)

export type EndpointType = z.infer<typeof EndpointTypeSchema>

export const SoftwareUpdatesEndDateSchema = z.string().min(1).max(25)

export type SoftwareUpdatesEndDate = z.infer<typeof SoftwareUpdatesEndDateSchema>

export const DeprecationDateSchema = z.string().min(1).max(25)

export type DeprecationDate = z.infer<typeof DeprecationDateSchema>

export const GatewayCapacitySchema = z.enum(['Small', 'Medium', 'Large'])

export type GatewayCapacity = z.infer<typeof GatewayCapacitySchema>

export const SupportedGatewayCapacitiesSchema = z.array(GatewayCapacitySchema)

export type SupportedGatewayCapacities = z.infer<typeof SupportedGatewayCapacitiesSchema>

export const HostEnvironmentIdSchema = z.string().min(1).max(1024)

export type HostEnvironmentId = z.infer<typeof HostEnvironmentIdSchema>

export const DescribeGatewayInformationOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    GatewayId: z
      .intersection(
        GatewayIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.',
          }),
      )
      .exactOptional(),
    GatewayName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name you configured for your gateway.' }),
      )
      .exactOptional(),
    GatewayTimezone: z
      .intersection(
        GatewayTimezoneSchema,
        z
          .any()
          .meta({
            description: 'A value that indicates the time zone configured for the gateway.',
          }),
      )
      .exactOptional(),
    GatewayState: z
      .intersection(
        GatewayStateSchema,
        z.any().meta({ description: 'A value that indicates the operating state of the gateway.' }),
      )
      .exactOptional(),
    GatewayNetworkInterfaces: z
      .intersection(
        GatewayNetworkInterfacesSchema,
        z
          .any()
          .meta({
            description:
              'A <a>NetworkInterface</a> array that contains descriptions of the gateway network interfaces.',
          }),
      )
      .exactOptional(),
    GatewayType: z
      .intersection(GatewayTypeSchema, z.any().meta({ description: 'The type of the gateway.' }))
      .exactOptional(),
    NextUpdateAvailabilityDate: z
      .intersection(
        NextUpdateAvailabilityDateSchema,
        z
          .any()
          .meta({
            description:
              'The date on which an update to the gateway is available. This date is in the time zone of the gateway. If the gateway is not available for an update this field is not returned in the response.',
          }),
      )
      .exactOptional(),
    LastSoftwareUpdate: z
      .intersection(
        LastSoftwareUpdateSchema,
        z
          .any()
          .meta({
            description:
              'The date on which the last software update was applied to the gateway. If the gateway has never been updated, this field does not return a value in the response. This only only exist and returns once it have been chosen and set by the SGW service, based on the OS version of the gateway VM',
          }),
      )
      .exactOptional(),
    Ec2InstanceId: z
      .intersection(
        Ec2InstanceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon EC2 instance that was used to launch the gateway.',
          }),
      )
      .exactOptional(),
    Ec2InstanceRegion: z
      .intersection(
        Ec2InstanceRegionSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region where the Amazon EC2 instance is located.',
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
              'A list of up to 50 tags assigned to the gateway, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
          }),
      )
      .exactOptional(),
    VPCEndpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The configuration settings for the virtual private cloud (VPC) endpoint for your gateway.',
          }),
      )
      .exactOptional(),
    CloudWatchLogGroupARN: z
      .intersection(
        CloudWatchLogGroupARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that is used to monitor events in the gateway. This field only only exist and returns once it have been chosen and set by the SGW service, based on the OS version of the gateway VM',
          }),
      )
      .exactOptional(),
    HostEnvironment: z
      .intersection(
        HostEnvironmentSchema,
        z
          .any()
          .meta({
            description:
              'The type of hardware or software platform on which the gateway is running.',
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
              '<p>The type of endpoint for your gateway.</p> <p>Valid Values: <code>STANDARD</code> | <code>FIPS</code> </p>',
          }),
      )
      .exactOptional(),
    SoftwareUpdatesEndDate: z
      .intersection(
        SoftwareUpdatesEndDateSchema,
        z
          .any()
          .meta({
            description:
              'Date after which this gateway will not receive software updates for new features.',
          }),
      )
      .exactOptional(),
    DeprecationDate: z
      .intersection(
        DeprecationDateSchema,
        z
          .any()
          .meta({
            description:
              'Date after which this gateway will not receive software updates for new features and bug fixes.',
          }),
      )
      .exactOptional(),
    GatewayCapacity: z
      .intersection(
        GatewayCapacitySchema,
        z.any().meta({ description: "Specifies the size of the gateway's metadata cache." }),
      )
      .exactOptional(),
    SupportedGatewayCapacities: z
      .intersection(
        SupportedGatewayCapacitiesSchema,
        z
          .any()
          .meta({
            description:
              'A list of the metadata cache sizes that the gateway can support based on its current hardware specifications.',
          }),
      )
      .exactOptional(),
    HostEnvironmentId: z
      .intersection(
        HostEnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the specific instance of the host platform running the gateway. This value is only available for certain host environments, and its format depends on the host environment type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeGatewayInformationOutput = z.infer<
  typeof DescribeGatewayInformationOutputSchema
>

export const DescribeGatewayInformationInputSchema = z
  .object({ GatewayARN: GatewayARNSchema })
  .meta({ description: 'A JSON object containing the ID of the gateway.' })

export type DescribeGatewayInformationInput = z.infer<typeof DescribeGatewayInformationInputSchema>

export const DayOfMonthSchema = z.int().min(1).max(28)

export type DayOfMonth = z.infer<typeof DayOfMonthSchema>

export const DescribeMaintenanceStartTimeOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    HourOfDay: z
      .intersection(
        HourOfDaySchema,
        z
          .any()
          .meta({
            description:
              'The hour component of the maintenance start time represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
          }),
      )
      .exactOptional(),
    MinuteOfHour: z
      .intersection(
        MinuteOfHourSchema,
        z
          .any()
          .meta({
            description:
              'The minute component of the maintenance start time represented as <i>mm</i>, where <i>mm</i> is the minute (0 to 59). The minute of the hour is in the time zone of the gateway.',
          }),
      )
      .exactOptional(),
    DayOfWeek: z
      .intersection(
        DayOfWeekSchema,
        z
          .any()
          .meta({
            description:
              'An ordinal number between 0 and 6 that represents the day of the week, where 0 represents Sunday and 6 represents Saturday. The day of week is in the time zone of the gateway.',
          }),
      )
      .exactOptional(),
    DayOfMonth: z
      .intersection(
        DayOfMonthSchema,
        z
          .any()
          .meta({
            description:
              'The day of the month component of the maintenance start time represented as an ordinal number from 1 to 28, where 1 represents the first day of the month and 28 represents the last day of the month.',
          }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        GatewayTimezoneSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the time zone that is set for the gateway. The start time and day of week specified should be in the time zone of the gateway.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeMaintenanceStartTimeOutput = z.infer<
  typeof DescribeMaintenanceStartTimeOutputSchema
>

export const DescribeMaintenanceStartTimeInputSchema = z
  .object({ GatewayARN: GatewayARNSchema })
  .meta({ description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.' })

export type DescribeMaintenanceStartTimeInput = z.infer<
  typeof DescribeMaintenanceStartTimeInputSchema
>

export const FileShareIdSchema = z
  .string()
  .min(12)
  .max(30)
  .meta({ description: 'The ID of the file share.' })

export type FileShareId = z.infer<typeof FileShareIdSchema>

export const FileShareStatusSchema = z
  .string()
  .min(3)
  .max(50)
  .meta({
    description:
      '<p>The status of the file share.</p> <p>Valid Values: <code>CREATING</code> | <code>UPDATING</code> | <code>AVAILABLE</code> | <code>DELETING</code> </p>',
  })

export type FileShareStatus = z.infer<typeof FileShareStatusSchema>

export const PathSchema = z
  .string()
  .meta({ description: 'The file share path used by the NFS client to identify the mount point.' })

export type Path = z.infer<typeof PathSchema>

export const NFSFileShareInfoSchema = z
  .object({
    NFSFileShareDefaults: NFSFileShareDefaultsSchema.exactOptional(),
    FileShareARN: FileShareARNSchema.exactOptional(),
    FileShareId: FileShareIdSchema.exactOptional(),
    FileShareStatus: FileShareStatusSchema.exactOptional(),
    GatewayARN: GatewayARNSchema.exactOptional(),
    KMSEncrypted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    KMSKey: KMSKeySchema.exactOptional(),
    Path: PathSchema.exactOptional(),
    Role: RoleSchema.exactOptional(),
    LocationARN: LocationARNSchema.exactOptional(),
    DefaultStorageClass: z
      .intersection(
        StorageClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          }),
      )
      .exactOptional(),
    ObjectACL: ObjectACLSchema.exactOptional(),
    ClientList: FileShareClientListSchema.exactOptional(),
    Squash: SquashSchema.exactOptional(),
    ReadOnly: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    GuessMIMETypeEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    RequesterPays: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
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
              'A list of up to 50 tags assigned to the NFS file share, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
          }),
      )
      .exactOptional(),
    FileShareName: z
      .intersection(
        FileShareNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          }),
      )
      .exactOptional(),
    CacheAttributes: z
      .intersection(
        CacheAttributesSchema,
        z.any().meta({ description: 'Refresh cache information for the file share.' }),
      )
      .exactOptional(),
    NotificationPolicy: z
      .intersection(
        NotificationPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          }),
      )
      .exactOptional(),
    VPCEndpointDNSName: z
      .intersection(
        DNSHostNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the DNS name for the VPC endpoint that the NFS file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          }),
      )
      .exactOptional(),
    BucketRegion: z
      .intersection(
        RegionIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Region of the S3 bucket where the NFS file share stores files.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          }),
      )
      .exactOptional(),
    AuditDestinationARN: z
      .intersection(
        AuditDestinationARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Unix file permissions and ownership information assigned, by default, to native S3 objects when an S3 File Gateway discovers them in S3 buckets. This operation is only supported in S3 File Gateways.',
  })

export type NFSFileShareInfo = z.infer<typeof NFSFileShareInfoSchema>

export const NFSFileShareInfoListSchema = z.array(NFSFileShareInfoSchema)

export type NFSFileShareInfoList = z.infer<typeof NFSFileShareInfoListSchema>

export const DescribeNFSFileSharesOutputSchema = z
  .object({
    NFSFileShareInfoList: z
      .intersection(
        NFSFileShareInfoListSchema,
        z
          .any()
          .meta({
            description: 'An array containing a description for each requested file share.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeNFSFileSharesOutput' })

export type DescribeNFSFileSharesOutput = z.infer<typeof DescribeNFSFileSharesOutputSchema>

export const FileShareARNListSchema = z.array(FileShareARNSchema).min(1).max(10)

export type FileShareARNList = z.infer<typeof FileShareARNListSchema>

export const DescribeNFSFileSharesInputSchema = z
  .object({
    FileShareARNList: z.intersection(
      FileShareARNListSchema,
      z
        .any()
        .meta({
          description:
            'An array containing the Amazon Resource Name (ARN) of each file share to be described.',
        }),
    ),
  })
  .meta({ description: 'DescribeNFSFileSharesInput' })

export type DescribeNFSFileSharesInput = z.infer<typeof DescribeNFSFileSharesInputSchema>

export const SMBFileShareInfoSchema = z
  .object({
    FileShareARN: FileShareARNSchema.exactOptional(),
    FileShareId: FileShareIdSchema.exactOptional(),
    FileShareStatus: FileShareStatusSchema.exactOptional(),
    GatewayARN: GatewayARNSchema.exactOptional(),
    KMSEncrypted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    KMSKey: KMSKeySchema.exactOptional(),
    Path: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description: 'The file share path used by the SMB client to identify the mount point.',
          }),
      )
      .exactOptional(),
    Role: RoleSchema.exactOptional(),
    LocationARN: LocationARNSchema.exactOptional(),
    DefaultStorageClass: z
      .intersection(
        StorageClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          }),
      )
      .exactOptional(),
    ObjectACL: ObjectACLSchema.exactOptional(),
    ReadOnly: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    GuessMIMETypeEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    RequesterPays: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    SMBACLEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>If this value is set to <code>true</code>, it indicates that access control list (ACL) is enabled on the SMB file share. If it is set to <code>false</code>, it indicates that file and directory permissions are mapped to the POSIX permission.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    AccessBasedEnumeration: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description: 'Indicates whether <code>AccessBasedEnumeration</code> is enabled.',
          }),
      )
      .exactOptional(),
    AdminUserList: z
      .intersection(
        UserListSchema,
        z
          .any()
          .meta({
            description:
              'A list of users or groups in the Active Directory that have administrator rights to the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          }),
      )
      .exactOptional(),
    ValidUserList: z
      .intersection(
        UserListSchema,
        z
          .any()
          .meta({
            description:
              'A list of users or groups in the Active Directory that are allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          }),
      )
      .exactOptional(),
    InvalidUserList: z
      .intersection(
        UserListSchema,
        z
          .any()
          .meta({
            description:
              'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          }),
      )
      .exactOptional(),
    AuditDestinationARN: z
      .intersection(
        AuditDestinationARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
          }),
      )
      .exactOptional(),
    Authentication: AuthenticationSchema.exactOptional(),
    CaseSensitivity: z
      .intersection(
        CaseSensitivitySchema,
        z
          .any()
          .meta({
            description:
              'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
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
              'A list of up to 50 tags assigned to the SMB file share, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
          }),
      )
      .exactOptional(),
    FileShareName: z
      .intersection(
        FileShareNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          }),
      )
      .exactOptional(),
    CacheAttributes: z
      .intersection(
        CacheAttributesSchema,
        z.any().meta({ description: 'Refresh cache information for the file share.' }),
      )
      .exactOptional(),
    NotificationPolicy: z
      .intersection(
        NotificationPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          }),
      )
      .exactOptional(),
    VPCEndpointDNSName: z
      .intersection(
        DNSHostNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the DNS name for the VPC endpoint that the SMB file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          }),
      )
      .exactOptional(),
    BucketRegion: z
      .intersection(
        RegionIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Region of the S3 bucket where the SMB file share stores files.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
          }),
      )
      .exactOptional(),
    OplocksEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Windows file permissions and ownership information assigned, by default, to native S3 objects when S3 File Gateway discovers them in S3 buckets. This operation is only supported for S3 File Gateways.',
  })

export type SMBFileShareInfo = z.infer<typeof SMBFileShareInfoSchema>

export const SMBFileShareInfoListSchema = z.array(SMBFileShareInfoSchema)

export type SMBFileShareInfoList = z.infer<typeof SMBFileShareInfoListSchema>

export const DescribeSMBFileSharesOutputSchema = z
  .object({
    SMBFileShareInfoList: z
      .intersection(
        SMBFileShareInfoListSchema,
        z
          .any()
          .meta({
            description: 'An array containing a description for each requested file share.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeSMBFileSharesOutput' })

export type DescribeSMBFileSharesOutput = z.infer<typeof DescribeSMBFileSharesOutputSchema>

export const DescribeSMBFileSharesInputSchema = z
  .object({
    FileShareARNList: z.intersection(
      FileShareARNListSchema,
      z
        .any()
        .meta({
          description:
            'An array containing the Amazon Resource Name (ARN) of each file share to be described.',
        }),
    ),
  })
  .meta({ description: 'DescribeSMBFileSharesInput' })

export type DescribeSMBFileSharesInput = z.infer<typeof DescribeSMBFileSharesInputSchema>

export const DomainNameSchema = z
  .string()
  .regex(/^([a-zA-Z0-9]+[\\.-])+([a-zA-Z0-9])+$/)
  .min(1)
  .max(1024)

export type DomainName = z.infer<typeof DomainNameSchema>

export const ActiveDirectoryStatusSchema = z.enum([
  'ACCESS_DENIED',
  'DETACHED',
  'JOINED',
  'JOINING',
  'NETWORK_ERROR',
  'TIMEOUT',
  'UNKNOWN_ERROR',
])

export type ActiveDirectoryStatus = z.infer<typeof ActiveDirectoryStatusSchema>

export const SMBSecurityStrategySchema = z.enum([
  'ClientSpecified',
  'MandatorySigning',
  'MandatoryEncryption',
])

export type SMBSecurityStrategy = z.infer<typeof SMBSecurityStrategySchema>

export const SMBLocalGroupsSchema = z
  .object({
    GatewayAdmins: z
      .intersection(
        UserListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of Active Directory users and groups that have local Gateway Admin permissions. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>DOMAIN\\group1</code>, and <code>group1</code>.</p> <p>Gateway Admins can use the Shared Folders Microsoft Management Console snap-in to force-close files that are open and locked.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
  })

export type SMBLocalGroups = z.infer<typeof SMBLocalGroupsSchema>

export const DescribeSMBSettingsOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
  DomainName: z
    .intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain that the gateway is joined to.' }),
    )
    .exactOptional(),
  ActiveDirectoryStatus: z
    .intersection(
      ActiveDirectoryStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates the status of a gateway that is a member of the Active Directory domain.</p> <ul> <li> <p> <code>ACCESS_DENIED</code>: Indicates that the <code>JoinDomain</code> operation failed due to an authentication error.</p> </li> <li> <p> <code>DETACHED</code>: Indicates that gateway is not joined to a domain.</p> </li> <li> <p> <code>JOINED</code>: Indicates that the gateway has successfully joined a domain.</p> </li> <li> <p> <code>JOINING</code>: Indicates that a <code>JoinDomain</code> operation is in progress.</p> </li> <li> <p> <code>NETWORK_ERROR</code>: Indicates that <code>JoinDomain</code> operation failed due to a network or connectivity error.</p> </li> <li> <p> <code>TIMEOUT</code>: Indicates that the <code>JoinDomain</code> operation failed because the operation didn't complete within the allotted time.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code>: Indicates that the <code>JoinDomain</code> operation failed due to another type of error.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  SMBGuestPasswordSet: z
    .intersection(
      Boolean2Schema,
      z
        .any()
        .meta({
          description:
            '<p>This value is <code>true</code> if a password for the guest user <code>smbguest</code> is set, otherwise <code>false</code>. Only supported for S3 File Gateways.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
    )
    .exactOptional(),
  SMBSecurityStrategy: z
    .intersection(
      SMBSecurityStrategySchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of security strategy that was specified for file gateway.</p> <ul> <li> <p> <code>ClientSpecified</code>: If you use this option, requests are established based on what is negotiated by the client. This option is recommended when you want to maximize compatibility across different clients in your environment. Only supported for S3 File Gateways.</p> </li> <li> <p> <code>MandatorySigning</code>: If you use this option, file gateway only allows connections from SMBv2 or SMBv3 clients that have signing enabled. This option works with SMB clients on Microsoft Windows Vista, Windows Server 2008 or newer.</p> </li> <li> <p> <code>MandatoryEncryption</code>: If you use this option, file gateway only allows connections from SMBv3 clients that have encryption enabled. This option is highly recommended for environments that handle sensitive data. This option works with SMB clients on Microsoft Windows 8, Windows Server 2012 or newer.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  FileSharesVisible: z
    .intersection(
      Boolean2Schema,
      z
        .any()
        .meta({
          description:
            'The shares on this gateway appear when listing shares. Only supported for S3 File Gateways. ',
        }),
    )
    .exactOptional(),
  SMBLocalGroups: z
    .intersection(
      SMBLocalGroupsSchema,
      z
        .any()
        .meta({
          description:
            'A list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
        }),
    )
    .exactOptional(),
})

export type DescribeSMBSettingsOutput = z.infer<typeof DescribeSMBSettingsOutputSchema>

export const DescribeSMBSettingsInputSchema = z.object({ GatewayARN: GatewayARNSchema })

export type DescribeSMBSettingsInput = z.infer<typeof DescribeSMBSettingsInputSchema>

export const RecurrenceInHoursSchema = z.int().min(1).max(24)

export type RecurrenceInHours = z.infer<typeof RecurrenceInHoursSchema>

export const DescriptionSchema = z.string().min(1).max(255)

export type Description = z.infer<typeof DescriptionSchema>

export const DescribeSnapshotScheduleOutputSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the volume that was specified in the request.',
          }),
      )
      .exactOptional(),
    StartAt: z
      .intersection(
        HourOfDaySchema,
        z
          .any()
          .meta({
            description:
              'The hour of the day at which the snapshot schedule begins represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
          }),
      )
      .exactOptional(),
    RecurrenceInHours: z
      .intersection(
        RecurrenceInHoursSchema,
        z.any().meta({ description: 'The number of hours between snapshots.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The snapshot description.' }))
      .exactOptional(),
    Timezone: z
      .intersection(
        GatewayTimezoneSchema,
        z.any().meta({ description: 'A value that indicates the time zone of the gateway.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A list of up to 50 tags assigned to the snapshot schedule, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeSnapshotScheduleOutput = z.infer<typeof DescribeSnapshotScheduleOutputSchema>

export const DescribeSnapshotScheduleInputSchema = z
  .object({
    VolumeARN: z.intersection(
      VolumeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
        }),
    ),
  })
  .meta({
    description:
      'A JSON object containing the <a>DescribeSnapshotScheduleInput$VolumeARN</a> of the volume.',
  })

export type DescribeSnapshotScheduleInput = z.infer<typeof DescribeSnapshotScheduleInputSchema>

export const StorediSCSIVolumeSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the storage volume.' }),
      )
      .exactOptional(),
    VolumeId: z
      .intersection(
        VolumeIdSchema,
        z.any().meta({ description: 'The unique identifier of the volume, e.g., vol-AE4B946D.' }),
      )
      .exactOptional(),
    VolumeType: z
      .intersection(
        VolumeTypeSchema,
        z
          .any()
          .meta({
            description:
              'One of the VolumeType enumeration values describing the type of the volume.',
          }),
      )
      .exactOptional(),
    VolumeStatus: z
      .intersection(
        VolumeStatusSchema,
        z
          .any()
          .meta({
            description:
              'One of the VolumeStatus values that indicates the state of the storage volume.',
          }),
      )
      .exactOptional(),
    VolumeAttachmentStatus: z
      .intersection(
        VolumeAttachmentStatusSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether a storage volume is attached to, detached from, or is in the process of detaching from a gateway. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#attach-detach-volume">Moving your volumes to a different gateway</a>.',
          }),
      )
      .exactOptional(),
    VolumeSizeInBytes: z
      .intersection(LongSchema, z.any().meta({ description: 'The size of the volume in bytes.' }))
      .exactOptional(),
    VolumeProgress: z
      .intersection(
        DoubleObjectSchema,
        z
          .any()
          .meta({
            description:
              'Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the stored volume is not restoring or bootstrapping.',
          }),
      )
      .exactOptional(),
    VolumeDiskId: z
      .intersection(
        DiskIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the local disk that was specified in the <a>CreateStorediSCSIVolume</a> operation.',
          }),
      )
      .exactOptional(),
    SourceSnapshotId: z
      .intersection(
        SnapshotIdSchema,
        z
          .any()
          .meta({
            description:
              'If the stored volume was created from a snapshot, this field contains the snapshot ID used, e.g. snap-78e22663. Otherwise, this field is not included.',
          }),
      )
      .exactOptional(),
    PreservedExistingData: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates if when the stored volume was created, existing data on the underlying local disk was preserved.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    VolumeiSCSIAttributes: z
      .intersection(
        VolumeiSCSIAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        CreatedDateSchema,
        z
          .any()
          .meta({
            description:
              'The date the volume was created. Volumes created prior to March 28, 2017 don’t have this timestamp.',
          }),
      )
      .exactOptional(),
    VolumeUsedInBytes: z
      .intersection(
        VolumeUsedInBytesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The size of the data stored on the volume in bytes. This value is calculated based on the number of blocks that are touched, instead of the actual amount of data written. This value can be useful for sequential write patterns but less accurate for random write patterns. <code>VolumeUsedInBytes</code> is different from the compressed size of the volume, which is the value that is used to calculate your bill.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> </note>',
          }),
      )
      .exactOptional(),
    KMSKey: KMSKeySchema.exactOptional(),
    TargetName: z
      .intersection(
        TargetNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an iSCSI stored volume.' })

export type StorediSCSIVolume = z.infer<typeof StorediSCSIVolumeSchema>

export const StorediSCSIVolumesSchema = z.array(StorediSCSIVolumeSchema)

export type StorediSCSIVolumes = z.infer<typeof StorediSCSIVolumesSchema>

export const DescribeStorediSCSIVolumesOutputSchema = z
  .object({
    StorediSCSIVolumes: z
      .intersection(
        StorediSCSIVolumesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes a single unit of output from <a>DescribeStorediSCSIVolumes</a>. The following fields are returned:</p> <ul> <li> <p> <code>ChapEnabled</code>: Indicates whether mutual CHAP is enabled for the iSCSI target.</p> </li> <li> <p> <code>LunNumber</code>: The logical disk number.</p> </li> <li> <p> <code>NetworkInterfaceId</code>: The network interface ID of the stored volume that initiator use to map the stored volume as an iSCSI target.</p> </li> <li> <p> <code>NetworkInterfacePort</code>: The port used to communicate with iSCSI targets.</p> </li> <li> <p> <code>PreservedExistingData</code>: Indicates when the stored volume was created, existing data on the underlying local disk was preserved.</p> </li> <li> <p> <code>SourceSnapshotId</code>: If the stored volume was created from a snapshot, this field contains the snapshot ID used, e.g. <code>snap-1122aabb</code>. Otherwise, this field is not included.</p> </li> <li> <p> <code>StorediSCSIVolumes</code>: An array of StorediSCSIVolume objects where each object contains metadata about one stored volume.</p> </li> <li> <p> <code>TargetARN</code>: The Amazon Resource Name (ARN) of the volume target.</p> </li> <li> <p> <code>VolumeARN</code>: The Amazon Resource Name (ARN) of the stored volume.</p> </li> <li> <p> <code>VolumeDiskId</code>: The disk ID of the local disk that was specified in the <a>CreateStorediSCSIVolume</a> operation.</p> </li> <li> <p> <code>VolumeId</code>: The unique identifier of the storage volume, e.g. <code>vol-1122AABB</code>.</p> </li> <li> <p> <code>VolumeiSCSIAttributes</code>: An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.</p> </li> <li> <p> <code>VolumeProgress</code>: Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the stored volume is not restoring or bootstrapping.</p> </li> <li> <p> <code>VolumeSizeInBytes</code>: The size of the volume in bytes.</p> </li> <li> <p> <code>VolumeStatus</code>: One of the <code>VolumeStatus</code> values that indicates the state of the volume.</p> </li> <li> <p> <code>VolumeType</code>: One of the enumeration values describing the type of the volume. Currently, only <code>STORED</code> volumes are supported.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeStorediSCSIVolumesOutput = z.infer<
  typeof DescribeStorediSCSIVolumesOutputSchema
>

export const DescribeStorediSCSIVolumesInputSchema = z
  .object({
    VolumeARNs: z.intersection(
      VolumeARNsSchema,
      z
        .any()
        .meta({
          description:
            'An array of strings where each string represents the Amazon Resource Name (ARN) of a stored volume. All of the specified stored volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.',
        }),
    ),
  })
  .meta({
    description:
      'A JSON object containing a list of <a>DescribeStorediSCSIVolumesInput$VolumeARNs</a>.',
  })

export type DescribeStorediSCSIVolumesInput = z.infer<typeof DescribeStorediSCSIVolumesInputSchema>

export const TapeArchiveStatusSchema = z.string()

export type TapeArchiveStatus = z.infer<typeof TapeArchiveStatusSchema>

export const TapeUsageSchema = z.int()

export type TapeUsage = z.infer<typeof TapeUsageSchema>

export const TapeArchiveSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of an archived virtual tape.' }),
      )
      .exactOptional(),
    TapeBarcode: z
      .intersection(
        TapeBarcodeSchema,
        z.any().meta({ description: 'The barcode that identifies the archived virtual tape.' }),
      )
      .exactOptional(),
    TapeCreatedDate: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The date the virtual tape was created.' }),
      )
      .exactOptional(),
    TapeSizeInBytes: z
      .intersection(
        TapeSizeSchema,
        z.any().meta({ description: 'The size, in bytes, of the archived virtual tape.' }),
      )
      .exactOptional(),
    CompletionTime: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time that the archiving of the virtual tape was completed.</p> <p>The default timestamp format is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
          }),
      )
      .exactOptional(),
    RetrievedTo: z
      .intersection(
        GatewayARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the tape gateway that the virtual tape is being retrieved to.</p> <p>The virtual tape is retrieved from the virtual tape shelf (VTS).</p>',
          }),
      )
      .exactOptional(),
    TapeStatus: z
      .intersection(
        TapeArchiveStatusSchema,
        z.any().meta({ description: 'The current state of the archived virtual tape.' }),
      )
      .exactOptional(),
    TapeUsedInBytes: z
      .intersection(
        TapeUsageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The size, in bytes, of data stored on the virtual tape.</p> <note> <p>This value is not available for tapes created prior to May 13, 2015.</p> </note>',
          }),
      )
      .exactOptional(),
    KMSKey: KMSKeySchema.exactOptional(),
    PoolId: z
      .intersection(
        PoolIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the pool that was used to archive the tape. The tapes in this pool are archived in the S3 storage class that is associated with the pool.',
          }),
      )
      .exactOptional(),
    Worm: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>true</code> if the archived tape is stored as write-once-read-many (WORM).',
          }),
      )
      .exactOptional(),
    RetentionStartDate: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'If the archived tape is subject to tape retention lock, the date that the archived tape started being retained.',
          }),
      )
      .exactOptional(),
    PoolEntryDate: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time that the tape entered the custom tape pool.</p> <p>The default timestamp format is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents a virtual tape that is archived in the virtual tape shelf (VTS).',
  })

export type TapeArchive = z.infer<typeof TapeArchiveSchema>

export const TapeArchivesSchema = z.array(TapeArchiveSchema)

export type TapeArchives = z.infer<typeof TapeArchivesSchema>

export const MarkerSchema = z.string().min(1).max(1000)

export type Marker = z.infer<typeof MarkerSchema>

export const DescribeTapeArchivesOutputSchema = z
  .object({
    TapeArchives: z
      .intersection(
        TapeArchivesSchema,
        z
          .any()
          .meta({
            description:
              'An array of virtual tape objects in the virtual tape shelf (VTS). The description includes of the Amazon Resource Name (ARN) of the virtual tapes. The information returned includes the Amazon Resource Names (ARNs) of the tapes, size of the tapes, status of the tapes, progress of the description, and tape barcode.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which the virtual tapes that were fetched for description ended. Use this marker in your next request to fetch the next set of virtual tapes in the virtual tape shelf (VTS). If there are no more virtual tapes to describe, this field does not appear in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeTapeArchivesOutput = z.infer<typeof DescribeTapeArchivesOutputSchema>

export const DescribeTapeArchivesInputSchema = z
  .object({
    TapeARNs: z
      .intersection(
        TapeARNsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin describing virtual tapes.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that the number of virtual tapes described be limited to the specified number.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeTapeArchivesInput' })

export type DescribeTapeArchivesInput = z.infer<typeof DescribeTapeArchivesInputSchema>

export const TapeRecoveryPointStatusSchema = z.string()

export type TapeRecoveryPointStatus = z.infer<typeof TapeRecoveryPointStatusSchema>

export const TapeRecoveryPointInfoSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the virtual tape.' }),
      )
      .exactOptional(),
    TapeRecoveryPointTime: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time when the point-in-time view of the virtual tape was replicated for later recovery.</p> <p>The default timestamp format of the tape recovery point time is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
          }),
      )
      .exactOptional(),
    TapeSizeInBytes: z
      .intersection(
        TapeSizeSchema,
        z.any().meta({ description: 'The size, in bytes, of the virtual tapes to recover.' }),
      )
      .exactOptional(),
    TapeStatus: z
      .intersection(
        TapeRecoveryPointStatusSchema,
        z.any().meta({ description: 'The status of the virtual tapes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a recovery point.' })

export type TapeRecoveryPointInfo = z.infer<typeof TapeRecoveryPointInfoSchema>

export const TapeRecoveryPointInfosSchema = z.array(TapeRecoveryPointInfoSchema)

export type TapeRecoveryPointInfos = z.infer<typeof TapeRecoveryPointInfosSchema>

export const DescribeTapeRecoveryPointsOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    TapeRecoveryPointInfos: z
      .intersection(
        TapeRecoveryPointInfosSchema,
        z
          .any()
          .meta({
            description:
              'An array of TapeRecoveryPointInfos that are available for the specified gateway.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              '<p>An opaque string that indicates the position at which the virtual tape recovery points that were listed for description ended.</p> <p>Use this marker in your next request to list the next set of virtual tape recovery points in the list. If there are no more recovery points to describe, this field does not appear in the response.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeTapeRecoveryPointsOutput = z.infer<
  typeof DescribeTapeRecoveryPointsOutputSchema
>

export const DescribeTapeRecoveryPointsInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin describing the virtual tape recovery points.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that the number of virtual tape recovery points that are described be limited to the specified number.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeTapeRecoveryPointsInput' })

export type DescribeTapeRecoveryPointsInput = z.infer<typeof DescribeTapeRecoveryPointsInputSchema>

export const TapeStatusSchema = z.string()

export type TapeStatus = z.infer<typeof TapeStatusSchema>

export const VTLDeviceARNSchema = z.string().min(50).max(500)

export type VTLDeviceARN = z.infer<typeof VTLDeviceARNSchema>

export const TapeSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the virtual tape.' }),
      )
      .exactOptional(),
    TapeBarcode: z
      .intersection(
        TapeBarcodeSchema,
        z.any().meta({ description: 'The barcode that identifies a specific virtual tape.' }),
      )
      .exactOptional(),
    TapeCreatedDate: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The date the virtual tape was created.' }),
      )
      .exactOptional(),
    TapeSizeInBytes: z
      .intersection(
        TapeSizeSchema,
        z.any().meta({ description: 'The size, in bytes, of the virtual tape capacity.' }),
      )
      .exactOptional(),
    TapeStatus: z
      .intersection(
        TapeStatusSchema,
        z.any().meta({ description: 'The current state of the virtual tape.' }),
      )
      .exactOptional(),
    VTLDevice: z
      .intersection(
        VTLDeviceARNSchema,
        z
          .any()
          .meta({
            description:
              'The virtual tape library (VTL) device that the virtual tape is associated with.',
          }),
      )
      .exactOptional(),
    Progress: z
      .intersection(
        DoubleObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>For archiving virtual tapes, indicates how much data remains to be uploaded before archiving is complete.</p> <p>Range: 0 (not started) to 100 (complete).</p>',
          }),
      )
      .exactOptional(),
    TapeUsedInBytes: z
      .intersection(
        TapeUsageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The size, in bytes, of data stored on the virtual tape.</p> <note> <p>This value is not available for tapes created prior to May 13, 2015.</p> </note>',
          }),
      )
      .exactOptional(),
    KMSKey: KMSKeySchema.exactOptional(),
    PoolId: z
      .intersection(
        PoolIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the pool that contains tapes that will be archived. The tapes in this pool are archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
          }),
      )
      .exactOptional(),
    Worm: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If the tape is archived as write-once-read-many (WORM), this value is <code>true</code>.',
          }),
      )
      .exactOptional(),
    RetentionStartDate: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'The date that the tape is first archived with tape retention lock enabled.',
          }),
      )
      .exactOptional(),
    PoolEntryDate: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The date that the tape enters a custom tape pool.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a virtual tape object.' })

export type Tape = z.infer<typeof TapeSchema>

export const TapesSchema = z.array(TapeSchema)

export type Tapes = z.infer<typeof TapesSchema>

export const DescribeTapesOutputSchema = z
  .object({
    Tapes: z
      .intersection(
        TapesSchema,
        z.any().meta({ description: 'An array of virtual tape descriptions.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              '<p>An opaque string that can be used as part of a subsequent <code>DescribeTapes</code> call to retrieve the next page of results.</p> <p>If a response does not contain a marker, then there are no more results to be retrieved.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeTapesOutput = z.infer<typeof DescribeTapesOutputSchema>

export const DescribeTapesInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    TapeARNs: z
      .intersection(
        TapeARNsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe. If this parameter is not specified, Tape gateway returns a description of all virtual tapes associated with the specified gateway.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              '<p>A marker value, obtained in a previous call to <code>DescribeTapes</code>. This marker indicates which page of results to retrieve.</p> <p>If not specified, the first page of results is retrieved.</p>',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies that the number of virtual tapes described be limited to the specified number.</p> <note> <p>Amazon Web Services may impose its own limit, if this field is not set.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeTapesInput' })

export type DescribeTapesInput = z.infer<typeof DescribeTapesInputSchema>

export const DescribeUploadBufferOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    DiskIds: z
      .intersection(
        DiskIdsSchema,
        z
          .any()
          .meta({
            description:
              "An array of the gateway's local disk IDs that are configured as working storage. Each local disk ID is specified as a string (minimum length of 1 and maximum length of 300). If no local disks are configured as working storage, then the DiskIds array is empty.",
          }),
      )
      .exactOptional(),
    UploadBufferUsedInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: "The total number of bytes being used in the gateway's upload buffer.",
          }),
      )
      .exactOptional(),
    UploadBufferAllocatedInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: "The total number of bytes allocated in the gateway's as upload buffer.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        DiskIds: ['pci-0000:03:00.0-scsi-0:0:0:0', 'pci-0000:04:00.0-scsi-0:1:0:0'],
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        UploadBufferAllocatedInBytes: 161061273600,
        UploadBufferUsedInBytes: 0,
      },
    ],
  })

export type DescribeUploadBufferOutput = z.infer<typeof DescribeUploadBufferOutputSchema>

export const DescribeUploadBufferInputSchema = z.object({ GatewayARN: GatewayARNSchema })

export type DescribeUploadBufferInput = z.infer<typeof DescribeUploadBufferInputSchema>

export const VTLDeviceTypeSchema = z.string()

export type VTLDeviceType = z.infer<typeof VTLDeviceTypeSchema>

export const VTLDeviceVendorSchema = z.string()

export type VTLDeviceVendor = z.infer<typeof VTLDeviceVendorSchema>

export const VTLDeviceProductIdentifierSchema = z.string()

export type VTLDeviceProductIdentifier = z.infer<typeof VTLDeviceProductIdentifierSchema>

export const DeviceiSCSIAttributesSchema = z
  .object({
    TargetARN: z
      .intersection(
        TargetARNSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the unique Amazon Resource Name (ARN) that encodes the iSCSI qualified name(iqn) of a tape drive or media changer target.',
          }),
      )
      .exactOptional(),
    NetworkInterfaceId: z
      .intersection(
        NetworkInterfaceIdSchema,
        z.any().meta({ description: 'The network interface identifier of the VTL device.' }),
      )
      .exactOptional(),
    NetworkInterfacePort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The port used to communicate with iSCSI VTL device targets.' }),
      )
      .exactOptional(),
    ChapEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Indicates whether mutual CHAP is enabled for the iSCSI target.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lists iSCSI information about a VTL device.' })

export type DeviceiSCSIAttributes = z.infer<typeof DeviceiSCSIAttributesSchema>

export const VTLDeviceSchema = z
  .object({
    VTLDeviceARN: z
      .intersection(
        VTLDeviceARNSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the unique Amazon Resource Name (ARN) of the device (tape drive or media changer).',
          }),
      )
      .exactOptional(),
    VTLDeviceType: z
      .intersection(
        VTLDeviceTypeSchema,
        z.any().meta({ description: 'Specifies the type of device that the VTL device emulates.' }),
      )
      .exactOptional(),
    VTLDeviceVendor: z
      .intersection(
        VTLDeviceVendorSchema,
        z
          .any()
          .meta({
            description: 'Specifies the vendor of the device that the VTL device object emulates.',
          }),
      )
      .exactOptional(),
    VTLDeviceProductIdentifier: z
      .intersection(
        VTLDeviceProductIdentifierSchema,
        z
          .any()
          .meta({
            description: 'Specifies the model number of device that the VTL device emulates.',
          }),
      )
      .exactOptional(),
    DeviceiSCSIAttributes: z
      .intersection(
        DeviceiSCSIAttributesSchema,
        z.any().meta({ description: 'A list of iSCSI information about a VTL device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a device object associated with a tape gateway.' })

export type VTLDevice = z.infer<typeof VTLDeviceSchema>

export const VTLDevicesSchema = z.array(VTLDeviceSchema)

export type VTLDevices = z.infer<typeof VTLDevicesSchema>

export const DescribeVTLDevicesOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    VTLDevices: z
      .intersection(
        VTLDevicesSchema,
        z
          .any()
          .meta({
            description:
              'An array of VTL device objects composed of the Amazon Resource Name (ARN) of the VTL devices.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which the VTL devices that were fetched for description ended. Use the marker in your next request to fetch the next set of VTL devices in the list. If there are no more VTL devices to describe, this field does not appear in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeVTLDevicesOutput = z.infer<typeof DescribeVTLDevicesOutputSchema>

export const VTLDeviceARNsSchema = z.array(VTLDeviceARNSchema)

export type VTLDeviceARNs = z.infer<typeof VTLDeviceARNsSchema>

export const DescribeVTLDevicesInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    VTLDeviceARNs: z
      .intersection(
        VTLDeviceARNsSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of strings, where each string represents the Amazon Resource Name (ARN) of a VTL device.</p> <note> <p>All of the specified VTL devices must be from the same gateway. If no VTL devices are specified, the result will contain all devices on the specified gateway.</p> </note>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin describing the VTL devices.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that the number of VTL devices described be limited to the specified number.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeVTLDevicesInput' })

export type DescribeVTLDevicesInput = z.infer<typeof DescribeVTLDevicesInputSchema>

export const DescribeWorkingStorageOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    DiskIds: z
      .intersection(
        DiskIdsSchema,
        z
          .any()
          .meta({
            description:
              "An array of the gateway's local disk IDs that are configured as working storage. Each local disk ID is specified as a string (minimum length of 1 and maximum length of 300). If no local disks are configured as working storage, then the DiskIds array is empty.",
          }),
      )
      .exactOptional(),
    WorkingStorageUsedInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total working storage in bytes in use by the gateway. If no working storage is configured for the gateway, this field returns 0.',
          }),
      )
      .exactOptional(),
    WorkingStorageAllocatedInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total working storage in bytes allocated for the gateway. If no working storage is configured for the gateway, this field returns 0.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        DiskIds: ['pci-0000:03:00.0-scsi-0:0:0:0', 'pci-0000:03:00.0-scsi-0:0:1:0'],
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        WorkingStorageAllocatedInBytes: 2199023255552,
        WorkingStorageUsedInBytes: 789207040,
      },
    ],
  })

export type DescribeWorkingStorageOutput = z.infer<typeof DescribeWorkingStorageOutputSchema>

export const DescribeWorkingStorageInputSchema = z
  .object({ GatewayARN: GatewayARNSchema })
  .meta({ description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.' })

export type DescribeWorkingStorageInput = z.infer<typeof DescribeWorkingStorageInputSchema>

export const DetachVolumeOutputSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the volume that was detached.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'AttachVolumeOutput' })

export type DetachVolumeOutput = z.infer<typeof DetachVolumeOutputSchema>

export const DetachVolumeInputSchema = z
  .object({
    VolumeARN: z.intersection(
      VolumeARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the volume to detach from the gateway.',
        }),
    ),
    ForceDetach: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to forcibly remove the iSCSI connection of the target volume and detach the volume. The default is <code>false</code>. If this value is set to <code>false</code>, you must manually disconnect the iSCSI connection from the target volume.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'AttachVolumeInput' })

export type DetachVolumeInput = z.infer<typeof DetachVolumeInputSchema>

export const DisableGatewayOutputSchema = z
  .object({
    GatewayARN: z
      .intersection(
        GatewayARNSchema,
        z
          .any()
          .meta({ description: 'The unique Amazon Resource Name (ARN) of the disabled gateway.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'DisableGatewayOutput',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  })

export type DisableGatewayOutput = z.infer<typeof DisableGatewayOutputSchema>

export const DisableGatewayInputSchema = z
  .object({ GatewayARN: GatewayARNSchema })
  .meta({ description: 'DisableGatewayInput' })

export type DisableGatewayInput = z.infer<typeof DisableGatewayInputSchema>

export const DisassociateFileSystemOutputSchema = z.object({
  FileSystemAssociationARN: z
    .intersection(
      FileSystemAssociationARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the deleted file system association.',
        }),
    )
    .exactOptional(),
})

export type DisassociateFileSystemOutput = z.infer<typeof DisassociateFileSystemOutputSchema>

export const DisassociateFileSystemInputSchema = z.object({
  FileSystemAssociationARN: z.intersection(
    FileSystemAssociationARNSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the file system association to be deleted.',
      }),
  ),
  ForceDelete: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'If this value is set to true, the operation disassociates an Amazon FSx file system immediately. It ends all data uploads to the file system, and the file system association enters the <code>FORCE_DELETING</code> status. If this value is set to false, the Amazon FSx file system does not disassociate until all data is uploaded.',
        }),
    )
    .exactOptional(),
})

export type DisassociateFileSystemInput = z.infer<typeof DisassociateFileSystemInputSchema>

export const JoinDomainOutputSchema = z
  .object({
    GatewayARN: z
      .intersection(
        GatewayARNSchema,
        z
          .any()
          .meta({
            description:
              'The unique Amazon Resource Name (ARN) of the gateway that joined the domain.',
          }),
      )
      .exactOptional(),
    ActiveDirectoryStatus: z
      .intersection(
        ActiveDirectoryStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates the status of the gateway as a member of the Active Directory domain.</p> <ul> <li> <p> <code>ACCESS_DENIED</code>: Indicates that the <code>JoinDomain</code> operation failed due to an authentication error.</p> </li> <li> <p> <code>DETACHED</code>: Indicates that gateway is not joined to a domain.</p> </li> <li> <p> <code>JOINED</code>: Indicates that the gateway has successfully joined a domain.</p> </li> <li> <p> <code>JOINING</code>: Indicates that a <code>JoinDomain</code> operation is in progress.</p> </li> <li> <p> <code>NETWORK_ERROR</code>: Indicates that <code>JoinDomain</code> operation failed due to a network or connectivity error.</p> </li> <li> <p> <code>TIMEOUT</code>: Indicates that the <code>JoinDomain</code> operation failed because the operation didn't complete within the allotted time.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code>: Indicates that the <code>JoinDomain</code> operation failed due to another type of error.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'JoinDomainOutput' })

export type JoinDomainOutput = z.infer<typeof JoinDomainOutputSchema>

export const OrganizationalUnitSchema = z.string().min(1).max(1024)

export type OrganizationalUnit = z.infer<typeof OrganizationalUnitSchema>

export const HostSchema = z
  .string()
  .regex(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])(:(\d+))?$/)
  .min(6)
  .max(1024)

export type Host = z.infer<typeof HostSchema>

export const HostsSchema = z.array(HostSchema)

export type Hosts = z.infer<typeof HostsSchema>

export const TimeoutInSecondsSchema = z.int().min(0).max(3600)

export type TimeoutInSeconds = z.infer<typeof TimeoutInSecondsSchema>

export const JoinDomainInputSchema = z
  .object({
    GatewayARN: z.intersection(
      GatewayARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the gateway. Use the <code>ListGateways</code> operation to return a list of gateways for your account and Amazon Web Services Region.',
        }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain that you want the gateway to join.' }),
    ),
    OrganizationalUnit: z
      .intersection(
        OrganizationalUnitSchema,
        z
          .any()
          .meta({
            description:
              'The organizational unit (OU) is a container in an Active Directory that can hold users, groups, computers, and other OUs and this parameter specifies the OU that the gateway will join within the AD domain.',
          }),
      )
      .exactOptional(),
    DomainControllers: z
      .intersection(
        HostsSchema,
        z
          .any()
          .meta({
            description:
              'List of IPv4 addresses, NetBIOS names, or host names of your domain server. If you need to specify the port number include it after the colon (“:”). For example, <code>mydc.mydomain.com:389</code>.',
          }),
      )
      .exactOptional(),
    TimeoutInSeconds: z
      .intersection(
        TimeoutInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time in seconds, in which the <code>JoinDomain</code> operation must complete. The default is 20 seconds.',
          }),
      )
      .exactOptional(),
    UserName: z.intersection(
      DomainUserNameSchema,
      z
        .any()
        .meta({
          description:
            'Sets the user name of user who has permission to add the gateway to the Active Directory domain. The domain user account should be enabled to join computers to the domain. For example, you can use the domain administrator account or an account with delegated permissions to join computers to the domain.',
        }),
    ),
    Password: z.intersection(
      DomainUserPasswordSchema,
      z
        .any()
        .meta({
          description:
            'Sets the password of the user who has permission to add the gateway to the Active Directory domain.',
        }),
    ),
  })
  .meta({ description: 'JoinDomainInput' })

export type JoinDomainInput = z.infer<typeof JoinDomainInputSchema>

export const MinimumNumTapesSchema = z.int().min(1).max(10)

export type MinimumNumTapes = z.infer<typeof MinimumNumTapesSchema>

export const AutomaticTapeCreationRuleSchema = z
  .object({
    TapeBarcodePrefix: z.intersection(
      TapeBarcodePrefixSchema,
      z
        .any()
        .meta({
          description:
            '<p>A prefix that you append to the barcode of the virtual tape that you are creating. This prefix makes the barcode unique.</p> <note> <p>The prefix must be 1-4 characters in length and must be one of the uppercase letters from A to Z.</p> </note>',
        }),
    ),
    PoolId: z.intersection(
      PoolIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the Amazon S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
        }),
    ),
    TapeSizeInBytes: z.intersection(
      TapeSizeSchema,
      z.any().meta({ description: 'The size, in bytes, of the virtual tape capacity.' }),
    ),
    MinimumNumTapes: z.intersection(
      MinimumNumTapesSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of available virtual tapes that the gateway maintains at all times. If the number of tapes on the gateway goes below this value, the gateway creates as many new tapes as are needed to have <code>MinimumNumTapes</code> on the gateway. For more information about automatic tape creation, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/GettingStartedCreateTapes.html#CreateTapesAutomatically">Creating Tapes Automatically</a>.',
        }),
    ),
    Worm: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>true</code> to indicate that tapes are to be archived as write-once-read-many (WORM). Set to <code>false</code> when WORM is not enabled for tapes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An automatic tape creation policy consists of automatic tape creation rules where each rule defines when and how to create new tapes. For more information about automatic tape creation, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/GettingStartedCreateTapes.html#CreateTapesAutomatically">Creating Tapes Automatically</a>.',
  })

export type AutomaticTapeCreationRule = z.infer<typeof AutomaticTapeCreationRuleSchema>

export const AutomaticTapeCreationRulesSchema = z
  .array(AutomaticTapeCreationRuleSchema)
  .min(1)
  .max(10)

export type AutomaticTapeCreationRules = z.infer<typeof AutomaticTapeCreationRulesSchema>

export const AutomaticTapeCreationPolicyInfoSchema = z
  .object({
    AutomaticTapeCreationRules: z
      .intersection(
        AutomaticTapeCreationRulesSchema,
        z
          .any()
          .meta({
            description:
              'An automatic tape creation policy consists of a list of automatic tape creation rules. This returns the rules that determine when and how to automatically create new tapes.',
          }),
      )
      .exactOptional(),
    GatewayARN: GatewayARNSchema.exactOptional(),
  })
  .meta({
    description:
      "Information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
  })

export type AutomaticTapeCreationPolicyInfo = z.infer<typeof AutomaticTapeCreationPolicyInfoSchema>

export const AutomaticTapeCreationPolicyInfosSchema = z.array(AutomaticTapeCreationPolicyInfoSchema)

export type AutomaticTapeCreationPolicyInfos = z.infer<
  typeof AutomaticTapeCreationPolicyInfosSchema
>

export const ListAutomaticTapeCreationPoliciesOutputSchema = z.object({
  AutomaticTapeCreationPolicyInfos: z
    .intersection(
      AutomaticTapeCreationPolicyInfosSchema,
      z
        .any()
        .meta({
          description:
            "Gets a listing of information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
        }),
    )
    .exactOptional(),
})

export type ListAutomaticTapeCreationPoliciesOutput = z.infer<
  typeof ListAutomaticTapeCreationPoliciesOutputSchema
>

export const ListAutomaticTapeCreationPoliciesInputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
})

export type ListAutomaticTapeCreationPoliciesInput = z.infer<
  typeof ListAutomaticTapeCreationPoliciesInputSchema
>

export const FileShareTypeSchema = z
  .enum(['NFS', 'SMB'])
  .meta({ description: 'The type of the file share.' })

export type FileShareType = z.infer<typeof FileShareTypeSchema>

export const FileShareInfoSchema = z
  .object({
    FileShareType: FileShareTypeSchema.exactOptional(),
    FileShareARN: FileShareARNSchema.exactOptional(),
    FileShareId: FileShareIdSchema.exactOptional(),
    FileShareStatus: FileShareStatusSchema.exactOptional(),
    GatewayARN: GatewayARNSchema.exactOptional(),
  })
  .meta({ description: 'Describes a file share. Only supported S3 File Gateway.' })

export type FileShareInfo = z.infer<typeof FileShareInfoSchema>

export const FileShareInfoListSchema = z.array(FileShareInfoSchema)

export type FileShareInfoList = z.infer<typeof FileShareInfoListSchema>

export const ListFileSharesOutputSchema = z
  .object({
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If the request includes <code>Marker</code>, the response returns that value in this field.',
          }),
      )
      .exactOptional(),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If a value is present, there are more file shares to return. In a subsequent request, use <code>NextMarker</code> as the value for <code>Marker</code> to retrieve the next set of file shares.',
          }),
      )
      .exactOptional(),
    FileShareInfoList: z
      .intersection(
        FileShareInfoListSchema,
        z
          .any()
          .meta({
            description: "An array of information about the S3 File Gateway's file shares.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListFileShareOutput' })

export type ListFileSharesOutput = z.infer<typeof ListFileSharesOutputSchema>

export const ListFileSharesInputSchema = z
  .object({
    GatewayARN: z
      .intersection(
        GatewayARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the gateway whose file shares you want to list. If this field is not present, all file shares under your account are listed.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of file shares to return in the response. The value must be an integer with a value greater than zero. Optional.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'Opaque pagination token returned from a previous ListFileShares operation. If present, <code>Marker</code> specifies where to continue the list from after a previous call to ListFileShares. Optional.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListFileShareInput' })

export type ListFileSharesInput = z.infer<typeof ListFileSharesInputSchema>

export const FileSystemAssociationIdSchema = z.string().min(10).max(30)

export type FileSystemAssociationId = z.infer<typeof FileSystemAssociationIdSchema>

export const FileSystemAssociationSummarySchema = z
  .object({
    FileSystemAssociationId: z
      .intersection(
        FileSystemAssociationIdSchema,
        z.any().meta({ description: 'The ID of the file system association.' }),
      )
      .exactOptional(),
    FileSystemAssociationARN: z
      .intersection(
        FileSystemAssociationARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the file system association.' }),
      )
      .exactOptional(),
    FileSystemAssociationStatus: z
      .intersection(
        FileSystemAssociationStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the file share. Valid Values: <code>AVAILABLE</code> | <code>CREATING</code> | <code>DELETING</code> | <code>FORCE_DELETING</code> | <code>UPDATING</code> | <code>ERROR</code> ',
          }),
      )
      .exactOptional(),
    GatewayARN: GatewayARNSchema.exactOptional(),
  })
  .meta({
    description:
      'Gets the summary returned by <code>ListFileSystemAssociation</code>, which is a summary of a created file system association.',
  })

export type FileSystemAssociationSummary = z.infer<typeof FileSystemAssociationSummarySchema>

export const FileSystemAssociationSummaryListSchema = z.array(FileSystemAssociationSummarySchema)

export type FileSystemAssociationSummaryList = z.infer<
  typeof FileSystemAssociationSummaryListSchema
>

export const ListFileSystemAssociationsOutputSchema = z.object({
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description:
            'If the request includes <code>Marker</code>, the response returns that value in this field.',
        }),
    )
    .exactOptional(),
  NextMarker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description:
            'If a value is present, there are more file system associations to return. In a subsequent request, use <code>NextMarker</code> as the value for <code>Marker</code> to retrieve the next set of file system associations.',
        }),
    )
    .exactOptional(),
  FileSystemAssociationSummaryList: z
    .intersection(
      FileSystemAssociationSummaryListSchema,
      z
        .any()
        .meta({
          description:
            "An array of information about the Amazon FSx gateway's file system associations.",
        }),
    )
    .exactOptional(),
})

export type ListFileSystemAssociationsOutput = z.infer<
  typeof ListFileSystemAssociationsOutputSchema
>

export const ListFileSystemAssociationsInputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
  Limit: z
    .intersection(
      PositiveIntObjectSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of file system associations to return in the response. If present, <code>Limit</code> must be an integer with a value greater than zero. Optional.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description:
            'Opaque pagination token returned from a previous <code>ListFileSystemAssociations</code> operation. If present, <code>Marker</code> specifies where to continue the list from after a previous call to <code>ListFileSystemAssociations</code>. Optional.',
        }),
    )
    .exactOptional(),
})

export type ListFileSystemAssociationsInput = z.infer<typeof ListFileSystemAssociationsInputSchema>

export const GatewayOperationalStateSchema = z.string().min(2).max(25)

export type GatewayOperationalState = z.infer<typeof GatewayOperationalStateSchema>

export const GatewayInfoSchema = z
  .object({
    GatewayId: z
      .intersection(
        GatewayIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.',
          }),
      )
      .exactOptional(),
    GatewayARN: z
      .intersection(
        GatewayARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    GatewayType: z
      .intersection(GatewayTypeSchema, z.any().meta({ description: 'The type of the gateway.' }))
      .exactOptional(),
    GatewayOperationalState: z
      .intersection(
        GatewayOperationalStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the gateway.</p> <p>Valid Values: <code>DISABLED</code> | <code>ACTIVE</code> </p>',
          }),
      )
      .exactOptional(),
    GatewayName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the gateway.' }))
      .exactOptional(),
    Ec2InstanceId: z
      .intersection(
        Ec2InstanceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon EC2 instance that was used to launch the gateway.',
          }),
      )
      .exactOptional(),
    Ec2InstanceRegion: z
      .intersection(
        Ec2InstanceRegionSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region where the Amazon EC2 instance is located.',
          }),
      )
      .exactOptional(),
    HostEnvironment: z
      .intersection(
        HostEnvironmentSchema,
        z
          .any()
          .meta({
            description:
              'The type of hardware or software platform on which the gateway is running.',
          }),
      )
      .exactOptional(),
    HostEnvironmentId: z
      .intersection(
        HostEnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the specific instance of the host platform running the gateway. This value is only available for certain host environments, and its format depends on the host environment type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a gateway object.' })

export type GatewayInfo = z.infer<typeof GatewayInfoSchema>

export const GatewaysSchema = z.array(GatewayInfoSchema)

export type Gateways = z.infer<typeof GatewaysSchema>

export const ListGatewaysOutputSchema = z
  .object({
    Gateways: z
      .intersection(
        GatewaysSchema,
        z.any().meta({ description: 'An array of <a>GatewayInfo</a> objects.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'Use the marker in your next request to fetch the next set of gateways in the list. If there are no more gateways to list, this field does not appear in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Gateways: [
          { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
          { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-23A4567C' },
        ],
        Marker: '1',
      },
    ],
  })

export type ListGatewaysOutput = z.infer<typeof ListGatewaysOutputSchema>

export const ListGatewaysInputSchema = z
  .object({
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin the returned list of gateways.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that the list of gateways returned be limited to the specified number of items.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object containing zero or more of the following fields:</p> <ul> <li> <p> <a>ListGatewaysInput$Limit</a> </p> </li> <li> <p> <a>ListGatewaysInput$Marker</a> </p> </li> </ul>',
  })

export type ListGatewaysInput = z.infer<typeof ListGatewaysInputSchema>

export const DiskAllocationTypeSchema = z
  .string()
  .min(3)
  .max(100)
  .meta({
    description:
      '<p>One of the <code>DiskAllocationType</code> enumeration values that identifies how a local disk is used.</p> <p>Valid Values: <code>UPLOAD_BUFFER</code> | <code>CACHE_STORAGE</code> </p>',
  })

export type DiskAllocationType = z.infer<typeof DiskAllocationTypeSchema>

export const DiskAttributeSchema = z.string().min(1).max(64)

export type DiskAttribute = z.infer<typeof DiskAttributeSchema>

export const DiskAttributeListSchema = z
  .array(DiskAttributeSchema)
  .min(0)
  .max(10)
  .meta({ description: 'A list of values that represents attributes of a local disk.' })

export type DiskAttributeList = z.infer<typeof DiskAttributeListSchema>

export const DiskSchema = z
  .object({
    DiskId: z
      .intersection(
        DiskIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique device ID or other distinguishing data that identifies a local disk.',
          }),
      )
      .exactOptional(),
    DiskPath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The path of a local disk in the gateway virtual machine (VM).' }),
      )
      .exactOptional(),
    DiskNode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The device node of a local disk as assigned by the virtualization environment.',
          }),
      )
      .exactOptional(),
    DiskStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A value that represents the status of a local disk.' }),
      )
      .exactOptional(),
    DiskSizeInBytes: z
      .intersection(LongSchema, z.any().meta({ description: 'The local disk size in bytes.' }))
      .exactOptional(),
    DiskAllocationType: DiskAllocationTypeSchema.exactOptional(),
    DiskAllocationResource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The iSCSI qualified name (IQN) that is defined for a disk. This field is not included in the response if the local disk is not defined as an iSCSI target. The format of this field is <i>targetIqn::LUNNumber::region-volumeId</i>.',
          }),
      )
      .exactOptional(),
    DiskAttributeList: DiskAttributeListSchema.exactOptional(),
  })
  .meta({ description: "Represents a gateway's local disk." })

export type Disk = z.infer<typeof DiskSchema>

export const DisksSchema = z.array(DiskSchema)

export type Disks = z.infer<typeof DisksSchema>

export const ListLocalDisksOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    Disks: z
      .intersection(
        DisksSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListLocalDisksOutput$Disks</a> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListLocalDisksOutput = z.infer<typeof ListLocalDisksOutputSchema>

export const ListLocalDisksInputSchema = z
  .object({ GatewayARN: GatewayARNSchema })
  .meta({ description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.' })

export type ListLocalDisksInput = z.infer<typeof ListLocalDisksInputSchema>

export const ListTagsForResourceOutputSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to stop returning the list of tags.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({ description: 'An array that contains the tags for the specified resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'ListTagsForResourceOutput',
    examples: [
      {
        Marker: '1',
        ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B',
        Tags: [{ Key: 'Dev Gatgeway Region', Value: 'East Coast' }],
      },
    ],
  })

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
        }),
    ),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin returning the list of tags.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that the list of tags returned be limited to the specified number of items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListTagsForResourceInput' })

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const PoolStatusSchema = z.enum(['ACTIVE', 'DELETED'])

export type PoolStatus = z.infer<typeof PoolStatusSchema>

export const PoolInfoSchema = z
  .object({
    PoolARN: z
      .intersection(
        PoolARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the custom tape pool. Use the <a>ListTapePools</a> operation to return a list of custom tape pools for your account and Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    PoolName: z
      .intersection(
        PoolNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the custom tape pool. <code>PoolName</code> can use all ASCII characters, except '/' and '\\'.",
          }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        TapeStorageClassSchema,
        z
          .any()
          .meta({
            description:
              'The storage class that is associated with the custom pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
          }),
      )
      .exactOptional(),
    RetentionLockType: z
      .intersection(
        RetentionLockTypeSchema,
        z
          .any()
          .meta({
            description:
              'Tape retention lock type, which can be configured in two modes. When configured in governance mode, Amazon Web Services accounts with specific IAM permissions are authorized to remove the tape retention lock from archived virtual tapes. When configured in compliance mode, the tape retention lock cannot be removed by any user, including the root Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    RetentionLockTimeInDays: z
      .intersection(
        RetentionLockTimeInDaysSchema,
        z
          .any()
          .meta({
            description:
              'Tape retention lock time is set in days. Tape retention lock can be enabled for up to 100 years (36,500 days).',
          }),
      )
      .exactOptional(),
    PoolStatus: z
      .intersection(
        PoolStatusSchema,
        z
          .any()
          .meta({
            description:
              'Status of the custom tape pool. Pool can be <code>ACTIVE</code> or <code>DELETED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a custom tape pool.' })

export type PoolInfo = z.infer<typeof PoolInfoSchema>

export const PoolInfosSchema = z.array(PoolInfoSchema)

export type PoolInfos = z.infer<typeof PoolInfosSchema>

export const ListTapePoolsOutputSchema = z.object({
  PoolInfos: z
    .intersection(
      PoolInfosSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>PoolInfo</code> objects, where each object describes a single custom tape pool. If there are no custom tape pools, the <code>PoolInfos</code> is an empty array. ',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description:
            'A string that indicates the position at which to begin the returned list of tape pools. Use the marker in your next request to continue pagination of tape pools. If there are no more tape pools to list, this element does not appear in the response body. ',
        }),
    )
    .exactOptional(),
})

export type ListTapePoolsOutput = z.infer<typeof ListTapePoolsOutputSchema>

export const PoolARNsSchema = z.array(PoolARNSchema)

export type PoolARNs = z.infer<typeof PoolARNsSchema>

export const ListTapePoolsInputSchema = z.object({
  PoolARNs: z
    .intersection(
      PoolARNsSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of each of the custom tape pools you want to list. If you don't specify a custom tape pool ARN, the response lists all custom tape pools. ",
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description:
            'A string that indicates the position at which to begin the returned list of tape pools.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntObjectSchema,
      z
        .any()
        .meta({
          description:
            'An optional number limit for the tape pools in the list returned by this call.',
        }),
    )
    .exactOptional(),
})

export type ListTapePoolsInput = z.infer<typeof ListTapePoolsInputSchema>

export const TapeInfoSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of a virtual tape.' }),
      )
      .exactOptional(),
    TapeBarcode: z
      .intersection(
        TapeBarcodeSchema,
        z.any().meta({ description: 'The barcode that identifies a specific virtual tape.' }),
      )
      .exactOptional(),
    TapeSizeInBytes: z
      .intersection(
        TapeSizeSchema,
        z.any().meta({ description: 'The size, in bytes, of a virtual tape.' }),
      )
      .exactOptional(),
    TapeStatus: z
      .intersection(TapeStatusSchema, z.any().meta({ description: 'The status of the tape.' }))
      .exactOptional(),
    GatewayARN: z
      .intersection(
        GatewayARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    PoolId: z
      .intersection(
        PoolIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
          }),
      )
      .exactOptional(),
    RetentionStartDate: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({ description: 'The date that the tape became subject to tape retention lock.' }),
      )
      .exactOptional(),
    PoolEntryDate: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'The date that the tape entered the custom tape pool with tape retention lock enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a virtual tape.' })

export type TapeInfo = z.infer<typeof TapeInfoSchema>

export const TapeInfosSchema = z
  .array(TapeInfoSchema)
  .meta({
    description:
      'An array of <a>TapeInfo</a> objects, where each object describes a single tape. If there are no tapes in the tape library or VTS, then the <code>TapeInfos</code> is an empty array.',
  })

export type TapeInfos = z.infer<typeof TapeInfosSchema>

export const ListTapesOutputSchema = z
  .object({
    TapeInfos: TapeInfosSchema.exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates the position at which to begin returning the next list of tapes. Use the marker in your next request to continue pagination of tapes. If there are no more tapes to list, this element does not appear in the response body.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListTapesOutput$Marker</a> </p> </li> <li> <p> <a>ListTapesOutput$VolumeInfos</a> </p> </li> </ul>',
  })

export type ListTapesOutput = z.infer<typeof ListTapesOutputSchema>

export const ListTapesInputSchema = z
  .object({
    TapeARNs: TapeARNsSchema.exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates the position at which to begin the returned list of tapes.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntObjectSchema,
        z
          .any()
          .meta({
            description:
              'An optional number limit for the tapes in the list returned by this call.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListTapesInput$Limit</a> </p> </li> <li> <p> <a>ListTapesInput$Marker</a> </p> </li> <li> <p> <a>ListTapesInput$TapeARNs</a> </p> </li> </ul>',
  })

export type ListTapesInput = z.infer<typeof ListTapesInputSchema>

export const InitiatorSchema = z.string().min(1).max(50)

export type Initiator = z.infer<typeof InitiatorSchema>

export const InitiatorsSchema = z.array(InitiatorSchema)

export type Initiators = z.infer<typeof InitiatorsSchema>

export const ListVolumeInitiatorsOutputSchema = z
  .object({
    Initiators: z
      .intersection(
        InitiatorsSchema,
        z
          .any()
          .meta({
            description:
              'The host names and port numbers of all iSCSI initiators that are connected to the gateway.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListVolumeInitiatorsOutput' })

export type ListVolumeInitiatorsOutput = z.infer<typeof ListVolumeInitiatorsOutputSchema>

export const ListVolumeInitiatorsInputSchema = z
  .object({
    VolumeARN: z.intersection(
      VolumeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes for the gateway.',
        }),
    ),
  })
  .meta({ description: 'ListVolumeInitiatorsInput' })

export type ListVolumeInitiatorsInput = z.infer<typeof ListVolumeInitiatorsInputSchema>

export const VolumeRecoveryPointInfoSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the volume target.' }),
      )
      .exactOptional(),
    VolumeSizeInBytes: z
      .intersection(LongSchema, z.any().meta({ description: 'The size of the volume in bytes.' }))
      .exactOptional(),
    VolumeUsageInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>The size of the data stored on the volume in bytes.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> </note>',
          }),
      )
      .exactOptional(),
    VolumeRecoveryPointTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time the recovery point was taken.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a storage volume recovery point object.' })

export type VolumeRecoveryPointInfo = z.infer<typeof VolumeRecoveryPointInfoSchema>

export const VolumeRecoveryPointInfosSchema = z.array(VolumeRecoveryPointInfoSchema)

export type VolumeRecoveryPointInfos = z.infer<typeof VolumeRecoveryPointInfosSchema>

export const ListVolumeRecoveryPointsOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    VolumeRecoveryPointInfos: z
      .intersection(
        VolumeRecoveryPointInfosSchema,
        z.any().meta({ description: 'An array of <a>VolumeRecoveryPointInfo</a> objects.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListVolumeRecoveryPointsOutput = z.infer<typeof ListVolumeRecoveryPointsOutputSchema>

export const ListVolumeRecoveryPointsInputSchema = z.object({ GatewayARN: GatewayARNSchema })

export type ListVolumeRecoveryPointsInput = z.infer<typeof ListVolumeRecoveryPointsInputSchema>

export const VolumeInfoSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) for the storage volume. For example, the following is a valid ARN:</p> <p> <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB</code> </p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
          }),
      )
      .exactOptional(),
    VolumeId: z
      .intersection(
        VolumeIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier assigned to the volume. This ID becomes part of the volume Amazon Resource Name (ARN), which you use as input for other operations.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
          }),
      )
      .exactOptional(),
    GatewayARN: GatewayARNSchema.exactOptional(),
    GatewayId: z
      .intersection(
        GatewayIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
          }),
      )
      .exactOptional(),
    VolumeType: z
      .intersection(
        VolumeTypeSchema,
        z
          .any()
          .meta({
            description:
              'One of the VolumeType enumeration values describing the type of the volume.',
          }),
      )
      .exactOptional(),
    VolumeSizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>The size of the volume in bytes.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
          }),
      )
      .exactOptional(),
    VolumeAttachmentStatus: z
      .intersection(
        VolumeAttachmentStatusSchema,
        z
          .any()
          .meta({
            description:
              'One of the VolumeStatus values that indicates the state of the storage volume.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a storage volume object.' })

export type VolumeInfo = z.infer<typeof VolumeInfoSchema>

export const VolumeInfosSchema = z.array(VolumeInfoSchema)

export type VolumeInfos = z.infer<typeof VolumeInfosSchema>

export const ListVolumesOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'Use the marker in your next request to continue pagination of iSCSI volumes. If there are no more volumes to list, this field does not appear in the response body.',
          }),
      )
      .exactOptional(),
    VolumeInfos: z
      .intersection(
        VolumeInfosSchema,
        z
          .any()
          .meta({
            description:
              'An array of <a>VolumeInfo</a> objects, where each object describes an iSCSI volume. If no volumes are defined for the gateway, then <code>VolumeInfos</code> is an empty array "[]".',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListVolumesOutput = z.infer<typeof ListVolumesOutputSchema>

export const ListVolumesInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates the position at which to begin the returned list of volumes. Obtain the marker from the response of a previous List iSCSI Volumes request.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that the list of volumes returned be limited to the specified number of items.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListVolumesInput$Limit</a> </p> </li> <li> <p> <a>ListVolumesInput$Marker</a> </p> </li> </ul>',
  })

export type ListVolumesInput = z.infer<typeof ListVolumesInputSchema>

export const NotificationIdSchema = z
  .string()
  .min(1)
  .max(2048)
  .meta({
    description:
      'The randomly generated ID of the notification that was sent. This ID is in UUID format.',
  })

export type NotificationId = z.infer<typeof NotificationIdSchema>

export const NotifyWhenUploadedOutputSchema = z.object({
  FileShareARN: FileShareARNSchema.exactOptional(),
  NotificationId: NotificationIdSchema.exactOptional(),
})

export type NotifyWhenUploadedOutput = z.infer<typeof NotifyWhenUploadedOutputSchema>

export const NotifyWhenUploadedInputSchema = z.object({ FileShareARN: FileShareARNSchema })

export type NotifyWhenUploadedInput = z.infer<typeof NotifyWhenUploadedInputSchema>

export const RefreshCacheOutputSchema = z
  .object({
    FileShareARN: FileShareARNSchema.exactOptional(),
    NotificationId: NotificationIdSchema.exactOptional(),
  })
  .meta({ description: 'RefreshCacheOutput' })

export type RefreshCacheOutput = z.infer<typeof RefreshCacheOutputSchema>

export const FolderSchema = z.string().min(1).max(1024)

export type Folder = z.infer<typeof FolderSchema>

export const FolderListSchema = z.array(FolderSchema).min(1).max(50)

export type FolderList = z.infer<typeof FolderListSchema>

export const RefreshCacheInputSchema = z
  .object({
    FileShareARN: z.intersection(
      FileShareARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the file share you want to refresh.',
        }),
    ),
    FolderList: z
      .intersection(
        FolderListSchema,
        z
          .any()
          .meta({
            description:
              'A comma-separated list of the paths of folders to refresh in the cache. The default is [<code>"/"</code>]. The default refreshes objects and folders at the root of the Amazon S3 bucket. If <code>Recursive</code> is set to <code>true</code>, the entire S3 bucket that the file share has access to is refreshed.',
          }),
      )
      .exactOptional(),
    Recursive: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              "<p>A value that specifies whether to recursively refresh folders in the cache. The refresh includes folders that were in the cache the last time the gateway listed the folder's contents. If this value set to <code>true</code>, each folder that is listed in <code>FolderList</code> is recursively updated. Otherwise, subfolders listed in <code>FolderList</code> are not refreshed. Only objects that are in folders listed directly under <code>FolderList</code> are found and used for the update. The default is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'RefreshCacheInput' })

export type RefreshCacheInput = z.infer<typeof RefreshCacheInputSchema>

export const RemoveTagsFromResourceOutputSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource that the tags were removed from.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'RemoveTagsFromResourceOutput',
    examples: [
      { ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    ],
  })

export type RemoveTagsFromResourceOutput = z.infer<typeof RemoveTagsFromResourceOutputSchema>

export const TagKeysSchema = z.array(TagKeySchema)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const RemoveTagsFromResourceInputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource you want to remove the tags from.',
        }),
    ),
    TagKeys: z.intersection(
      TagKeysSchema,
      z
        .any()
        .meta({
          description:
            'The keys of the tags you want to remove from the specified resource. A tag is composed of a key-value pair.',
        }),
    ),
  })
  .meta({ description: 'RemoveTagsFromResourceInput' })

export type RemoveTagsFromResourceInput = z.infer<typeof RemoveTagsFromResourceInputSchema>

export const ResetCacheOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-13B4567C' },
    ],
  })

export type ResetCacheOutput = z.infer<typeof ResetCacheOutputSchema>

export const ResetCacheInputSchema = z.object({ GatewayARN: GatewayARNSchema })

export type ResetCacheInput = z.infer<typeof ResetCacheInputSchema>

export const RetrieveTapeArchiveOutputSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the retrieved virtual tape.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'RetrieveTapeArchiveOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST0AA2AF' }],
  })

export type RetrieveTapeArchiveOutput = z.infer<typeof RetrieveTapeArchiveOutputSchema>

export const RetrieveTapeArchiveInputSchema = z
  .object({
    TapeARN: z.intersection(
      TapeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the virtual tape you want to retrieve from the virtual tape shelf (VTS).',
        }),
    ),
    GatewayARN: z.intersection(
      GatewayARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the gateway you want to retrieve the virtual tape to. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.</p> <p>You retrieve archived virtual tapes to only one gateway and the gateway must be a tape gateway.</p>',
        }),
    ),
  })
  .meta({ description: 'RetrieveTapeArchiveInput' })

export type RetrieveTapeArchiveInput = z.infer<typeof RetrieveTapeArchiveInputSchema>

export const RetrieveTapeRecoveryPointOutputSchema = z
  .object({
    TapeARN: z
      .intersection(
        TapeARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the virtual tape for which the recovery point was retrieved.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'RetrieveTapeRecoveryPointOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST0AA2AF' }],
  })

export type RetrieveTapeRecoveryPointOutput = z.infer<typeof RetrieveTapeRecoveryPointOutputSchema>

export const RetrieveTapeRecoveryPointInputSchema = z
  .object({
    TapeARN: z.intersection(
      TapeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the virtual tape for which you want to retrieve the recovery point.',
        }),
    ),
    GatewayARN: GatewayARNSchema,
  })
  .meta({ description: 'RetrieveTapeRecoveryPointInput' })

export type RetrieveTapeRecoveryPointInput = z.infer<typeof RetrieveTapeRecoveryPointInputSchema>

export const SetLocalConsolePasswordOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    ],
  })

export type SetLocalConsolePasswordOutput = z.infer<typeof SetLocalConsolePasswordOutputSchema>

export const LocalConsolePasswordSchema = z
  .string()
  .regex(/^[ -~]+$/)
  .min(6)
  .max(512)

export type LocalConsolePassword = z.infer<typeof LocalConsolePasswordSchema>

export const SetLocalConsolePasswordInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    LocalConsolePassword: z.intersection(
      LocalConsolePasswordSchema,
      z.any().meta({ description: 'The password you want to set for your VM local console.' }),
    ),
  })
  .meta({ description: 'SetLocalConsolePasswordInput' })

export type SetLocalConsolePasswordInput = z.infer<typeof SetLocalConsolePasswordInputSchema>

export const SetSMBGuestPasswordOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
})

export type SetSMBGuestPasswordOutput = z.infer<typeof SetSMBGuestPasswordOutputSchema>

export const SMBGuestPasswordSchema = z
  .string()
  .regex(/^[ -~]+$/)
  .min(6)
  .max(512)

export type SMBGuestPassword = z.infer<typeof SMBGuestPasswordSchema>

export const SetSMBGuestPasswordInputSchema = z
  .object({
    GatewayARN: z.intersection(
      GatewayARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the S3 File Gateway the SMB file share is associated with.',
        }),
    ),
    Password: z.intersection(
      SMBGuestPasswordSchema,
      z.any().meta({ description: 'The password that you want to set for your SMB server.' }),
    ),
  })
  .meta({ description: 'SetSMBGuestPasswordInput' })

export type SetSMBGuestPasswordInput = z.infer<typeof SetSMBGuestPasswordInputSchema>

export const ShutdownGatewayOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was shut down.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    ],
  })

export type ShutdownGatewayOutput = z.infer<typeof ShutdownGatewayOutputSchema>

export const ShutdownGatewayInputSchema = z
  .object({ GatewayARN: GatewayARNSchema })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway to shut down.',
  })

export type ShutdownGatewayInput = z.infer<typeof ShutdownGatewayInputSchema>

export const StartAvailabilityMonitorTestOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
})

export type StartAvailabilityMonitorTestOutput = z.infer<
  typeof StartAvailabilityMonitorTestOutputSchema
>

export const StartAvailabilityMonitorTestInputSchema = z.object({ GatewayARN: GatewayARNSchema })

export type StartAvailabilityMonitorTestInput = z.infer<
  typeof StartAvailabilityMonitorTestInputSchema
>

export const StartGatewayOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was restarted.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    ],
  })

export type StartGatewayOutput = z.infer<typeof StartGatewayOutputSchema>

export const StartGatewayInputSchema = z
  .object({ GatewayARN: GatewayARNSchema })
  .meta({
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway to start.',
  })

export type StartGatewayInput = z.infer<typeof StartGatewayInputSchema>

export const UpdateAutomaticTapeCreationPolicyOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
})

export type UpdateAutomaticTapeCreationPolicyOutput = z.infer<
  typeof UpdateAutomaticTapeCreationPolicyOutputSchema
>

export const UpdateAutomaticTapeCreationPolicyInputSchema = z.object({
  AutomaticTapeCreationRules: z.intersection(
    AutomaticTapeCreationRulesSchema,
    z
      .any()
      .meta({
        description:
          'An automatic tape creation policy consists of a list of automatic tape creation rules. The rules determine when and how to automatically create new tapes.',
      }),
  ),
  GatewayARN: GatewayARNSchema,
})

export type UpdateAutomaticTapeCreationPolicyInput = z.infer<
  typeof UpdateAutomaticTapeCreationPolicyInputSchema
>

export const UpdateBandwidthRateLimitOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose throttle information was updated.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  })

export type UpdateBandwidthRateLimitOutput = z.infer<typeof UpdateBandwidthRateLimitOutputSchema>

export const UpdateBandwidthRateLimitInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    AverageUploadRateLimitInBitsPerSec: z
      .intersection(
        BandwidthUploadRateLimitSchema,
        z
          .any()
          .meta({ description: 'The average upload bandwidth rate limit in bits per second.' }),
      )
      .exactOptional(),
    AverageDownloadRateLimitInBitsPerSec: z
      .intersection(
        BandwidthDownloadRateLimitSchema,
        z
          .any()
          .meta({ description: 'The average download bandwidth rate limit in bits per second.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageDownloadRateLimitInBitsPerSec</a> </p> </li> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageUploadRateLimitInBitsPerSec</a> </p> </li> </ul>',
  })

export type UpdateBandwidthRateLimitInput = z.infer<typeof UpdateBandwidthRateLimitInputSchema>

export const UpdateBandwidthRateLimitScheduleOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
})

export type UpdateBandwidthRateLimitScheduleOutput = z.infer<
  typeof UpdateBandwidthRateLimitScheduleOutputSchema
>

export const UpdateBandwidthRateLimitScheduleInputSchema = z.object({
  GatewayARN: GatewayARNSchema,
  BandwidthRateLimitIntervals: z.intersection(
    BandwidthRateLimitIntervalsSchema,
    z
      .any()
      .meta({
        description:
          ' An array containing bandwidth rate limit schedule intervals for a gateway. When no bandwidth rate limit intervals have been scheduled, the array is empty. ',
      }),
  ),
})

export type UpdateBandwidthRateLimitScheduleInput = z.infer<
  typeof UpdateBandwidthRateLimitScheduleInputSchema
>

export const UpdateChapCredentialsOutputSchema = z
  .object({
    TargetARN: z
      .intersection(
        TargetARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the target. This is the same target specified in the request.',
          }),
      )
      .exactOptional(),
    InitiatorName: z
      .intersection(
        IqnNameSchema,
        z
          .any()
          .meta({
            description:
              'The iSCSI initiator that connects to the target. This is the same initiator name specified in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        InitiatorName: 'iqn.1991-05.com.microsoft:computername.domain.example.com',
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
      },
    ],
  })

export type UpdateChapCredentialsOutput = z.infer<typeof UpdateChapCredentialsOutputSchema>

export const UpdateChapCredentialsInputSchema = z
  .object({
    TargetARN: z.intersection(
      TargetARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return the TargetARN for specified VolumeARN.',
        }),
    ),
    SecretToAuthenticateInitiator: z.intersection(
      ChapSecretSchema,
      z
        .any()
        .meta({
          description:
            '<p>The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.</p> <note> <p>The secret key must be between 12 and 16 bytes when encoded in UTF-8.</p> </note>',
        }),
    ),
    InitiatorName: z.intersection(
      IqnNameSchema,
      z.any().meta({ description: 'The iSCSI initiator that connects to the target.' }),
    ),
    SecretToAuthenticateTarget: z
      .intersection(
        ChapSecretSchema,
        z
          .any()
          .meta({
            description:
              '<p>The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g. Windows client).</p> <p>Byte constraints: Minimum bytes of 12. Maximum bytes of 16.</p> <note> <p>The secret key must be between 12 and 16 bytes when encoded in UTF-8.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateInitiator</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateTarget</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
  })

export type UpdateChapCredentialsInput = z.infer<typeof UpdateChapCredentialsInputSchema>

export const UpdateFileSystemAssociationOutputSchema = z.object({
  FileSystemAssociationARN: z
    .intersection(
      FileSystemAssociationARNSchema,
      z.any().meta({ description: 'The ARN of the updated file system association.' }),
    )
    .exactOptional(),
})

export type UpdateFileSystemAssociationOutput = z.infer<
  typeof UpdateFileSystemAssociationOutputSchema
>

export const UpdateFileSystemAssociationInputSchema = z.object({
  FileSystemAssociationARN: z.intersection(
    FileSystemAssociationARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the file system association that you want to update.',
      }),
  ),
  UserName: z
    .intersection(
      DomainUserNameSchema,
      z
        .any()
        .meta({
          description:
            'The user name of the user credential that has permission to access the root share D$ of the Amazon FSx file system. The user account must belong to the Amazon FSx delegated admin user group.',
        }),
    )
    .exactOptional(),
  Password: z
    .intersection(
      DomainUserPasswordSchema,
      z.any().meta({ description: 'The password of the user credential.' }),
    )
    .exactOptional(),
  AuditDestinationARN: z
    .intersection(
      AuditDestinationARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the storage used for the audit logs.',
        }),
    )
    .exactOptional(),
  CacheAttributes: CacheAttributesSchema.exactOptional(),
})

export type UpdateFileSystemAssociationInput = z.infer<
  typeof UpdateFileSystemAssociationInputSchema
>

export const UpdateGatewayInformationOutputSchema = z
  .object({
    GatewayARN: GatewayARNSchema.exactOptional(),
    GatewayName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name you configured for your gateway.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
    examples: [
      {
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        GatewayName: '',
      },
    ],
  })

export type UpdateGatewayInformationOutput = z.infer<typeof UpdateGatewayInformationOutputSchema>

export const UpdateGatewayInformationInputSchema = z.object({
  GatewayARN: GatewayARNSchema,
  GatewayName: GatewayNameSchema.exactOptional(),
  GatewayTimezone: z
    .intersection(
      GatewayTimezoneSchema,
      z.any().meta({ description: 'A value that indicates the time zone of the gateway.' }),
    )
    .exactOptional(),
  CloudWatchLogGroupARN: z
    .intersection(
      CloudWatchLogGroupARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that you want to use to monitor and log events in the gateway.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html">What is Amazon CloudWatch Logs?</a> </p>',
        }),
    )
    .exactOptional(),
  GatewayCapacity: z
    .intersection(
      GatewayCapacitySchema,
      z.any().meta({ description: "Specifies the size of the gateway's metadata cache." }),
    )
    .exactOptional(),
})

export type UpdateGatewayInformationInput = z.infer<typeof UpdateGatewayInformationInputSchema>

export const UpdateGatewaySoftwareNowOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  })

export type UpdateGatewaySoftwareNowOutput = z.infer<typeof UpdateGatewaySoftwareNowOutputSchema>

export const UpdateGatewaySoftwareNowInputSchema = z
  .object({ GatewayARN: GatewayARNSchema })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway to update.',
  })

export type UpdateGatewaySoftwareNowInput = z.infer<typeof UpdateGatewaySoftwareNowInputSchema>

export const UpdateMaintenanceStartTimeOutputSchema = z
  .object({ GatewayARN: GatewayARNSchema.exactOptional() })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose maintenance start time is updated.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  })

export type UpdateMaintenanceStartTimeOutput = z.infer<
  typeof UpdateMaintenanceStartTimeOutputSchema
>

export const UpdateMaintenanceStartTimeInputSchema = z
  .object({
    GatewayARN: GatewayARNSchema,
    HourOfDay: z.intersection(
      HourOfDaySchema,
      z
        .any()
        .meta({
          description:
            'The hour component of the maintenance start time represented as <i>hh</i>, where <i>hh</i> is the hour (00 to 23). The hour of the day is in the time zone of the gateway.',
        }),
    ),
    MinuteOfHour: z.intersection(
      MinuteOfHourSchema,
      z
        .any()
        .meta({
          description:
            'The minute component of the maintenance start time represented as <i>mm</i>, where <i>mm</i> is the minute (00 to 59). The minute of the hour is in the time zone of the gateway.',
        }),
    ),
    DayOfWeek: z
      .intersection(
        DayOfWeekSchema,
        z
          .any()
          .meta({
            description:
              'The day of the week component of the maintenance start time week represented as an ordinal number from 0 to 6, where 0 represents Sunday and 6 Saturday.',
          }),
      )
      .exactOptional(),
    DayOfMonth: z
      .intersection(
        DayOfMonthSchema,
        z
          .any()
          .meta({
            description:
              'The day of the month component of the maintenance start time represented as an ordinal number from 1 to 28, where 1 represents the first day of the month and 28 represents the last day of the month.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfMonth</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfWeek</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$HourOfDay</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$MinuteOfHour</a> </p> </li> </ul>',
  })

export type UpdateMaintenanceStartTimeInput = z.infer<typeof UpdateMaintenanceStartTimeInputSchema>

export const UpdateNFSFileShareOutputSchema = z
  .object({
    FileShareARN: z
      .intersection(
        FileShareARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the updated file share.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'UpdateNFSFileShareOutput' })

export type UpdateNFSFileShareOutput = z.infer<typeof UpdateNFSFileShareOutputSchema>

export const UpdateNFSFileShareInputSchema = z
  .object({
    FileShareARN: z.intersection(
      FileShareARNSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the file share to be updated.' }),
    ),
    KMSEncrypted: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          }),
      )
      .exactOptional(),
    NFSFileShareDefaults: z
      .intersection(
        NFSFileShareDefaultsSchema,
        z.any().meta({ description: 'The default values for the file share. Optional.' }),
      )
      .exactOptional(),
    DefaultStorageClass: z
      .intersection(
        StorageClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          }),
      )
      .exactOptional(),
    ObjectACL: z
      .intersection(
        ObjectACLSchema,
        z
          .any()
          .meta({
            description:
              'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
          }),
      )
      .exactOptional(),
    ClientList: z
      .intersection(
        FileShareClientListSchema,
        z
          .any()
          .meta({
            description:
              'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
          }),
      )
      .exactOptional(),
    Squash: z
      .intersection(
        SquashSchema,
        z
          .any()
          .meta({
            description:
              '<p>The user mapped to anonymous user.</p> <p>Valid values are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ReadOnly: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    GuessMIMETypeEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    RequesterPays: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    FileShareName: z
      .intersection(
        FileShareNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          }),
      )
      .exactOptional(),
    CacheAttributes: z
      .intersection(
        CacheAttributesSchema,
        z.any().meta({ description: 'Specifies refresh cache information for the file share.' }),
      )
      .exactOptional(),
    NotificationPolicy: z
      .intersection(
        NotificationPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          }),
      )
      .exactOptional(),
    AuditDestinationARN: z
      .intersection(
        AuditDestinationARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'UpdateNFSFileShareInput' })

export type UpdateNFSFileShareInput = z.infer<typeof UpdateNFSFileShareInputSchema>

export const UpdateSMBFileShareOutputSchema = z
  .object({
    FileShareARN: z
      .intersection(
        FileShareARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the updated SMB file share.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'UpdateSMBFileShareOutput' })

export type UpdateSMBFileShareOutput = z.infer<typeof UpdateSMBFileShareOutputSchema>

export const UpdateSMBFileShareInputSchema = z
  .object({
    FileShareARN: z.intersection(
      FileShareARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the SMB file share that you want to update.',
        }),
    ),
    KMSEncrypted: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
          }),
      )
      .exactOptional(),
    DefaultStorageClass: z
      .intersection(
        StorageClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
          }),
      )
      .exactOptional(),
    ObjectACL: z
      .intersection(
        ObjectACLSchema,
        z
          .any()
          .meta({
            description:
              'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
          }),
      )
      .exactOptional(),
    ReadOnly: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    GuessMIMETypeEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    RequesterPays: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    SMBACLEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Set this value to <code>true</code> to enable access control list (ACL) on the SMB file share. Set it to <code>false</code> to map file and directory permissions to the POSIX permissions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    AccessBasedEnumeration: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              'The files and folders on this share will only be visible to users with read access.',
          }),
      )
      .exactOptional(),
    AdminUserList: z
      .intersection(
        UserListSchema,
        z
          .any()
          .meta({
            description:
              'A list of users or groups in the Active Directory that have administrator rights to the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          }),
      )
      .exactOptional(),
    ValidUserList: z
      .intersection(
        UserListSchema,
        z
          .any()
          .meta({
            description:
              'A list of users or groups in the Active Directory that are allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          }),
      )
      .exactOptional(),
    InvalidUserList: z
      .intersection(
        UserListSchema,
        z
          .any()
          .meta({
            description:
              'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
          }),
      )
      .exactOptional(),
    AuditDestinationARN: z
      .intersection(
        AuditDestinationARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
          }),
      )
      .exactOptional(),
    CaseSensitivity: z
      .intersection(
        CaseSensitivitySchema,
        z
          .any()
          .meta({
            description:
              'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
          }),
      )
      .exactOptional(),
    FileShareName: z
      .intersection(
        FileShareNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
          }),
      )
      .exactOptional(),
    CacheAttributes: z
      .intersection(
        CacheAttributesSchema,
        z.any().meta({ description: 'Specifies refresh cache information for the file share.' }),
      )
      .exactOptional(),
    NotificationPolicy: z
      .intersection(
        NotificationPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
          }),
      )
      .exactOptional(),
    OplocksEnabled: z
      .intersection(
        Boolean2Schema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'UpdateSMBFileShareInput' })

export type UpdateSMBFileShareInput = z.infer<typeof UpdateSMBFileShareInputSchema>

export const UpdateSMBFileShareVisibilityOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
})

export type UpdateSMBFileShareVisibilityOutput = z.infer<
  typeof UpdateSMBFileShareVisibilityOutputSchema
>

export const UpdateSMBFileShareVisibilityInputSchema = z.object({
  GatewayARN: GatewayARNSchema,
  FileSharesVisible: z.intersection(
    Boolean2Schema,
    z.any().meta({ description: 'The shares on this gateway appear when listing shares.' }),
  ),
})

export type UpdateSMBFileShareVisibilityInput = z.infer<
  typeof UpdateSMBFileShareVisibilityInputSchema
>

export const UpdateSMBLocalGroupsOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
})

export type UpdateSMBLocalGroupsOutput = z.infer<typeof UpdateSMBLocalGroupsOutputSchema>

export const UpdateSMBLocalGroupsInputSchema = z.object({
  GatewayARN: GatewayARNSchema,
  SMBLocalGroups: z.intersection(
    SMBLocalGroupsSchema,
    z
      .any()
      .meta({
        description:
          'A list of Active Directory users and groups that you want to grant special permissions for SMB file shares on the gateway.',
      }),
  ),
})

export type UpdateSMBLocalGroupsInput = z.infer<typeof UpdateSMBLocalGroupsInputSchema>

export const UpdateSMBSecurityStrategyOutputSchema = z.object({
  GatewayARN: GatewayARNSchema.exactOptional(),
})

export type UpdateSMBSecurityStrategyOutput = z.infer<typeof UpdateSMBSecurityStrategyOutputSchema>

export const UpdateSMBSecurityStrategyInputSchema = z.object({
  GatewayARN: GatewayARNSchema,
  SMBSecurityStrategy: z.intersection(
    SMBSecurityStrategySchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the type of security strategy.</p> <p>ClientSpecified: if you use this option, requests are established based on what is negotiated by the client. This option is recommended when you want to maximize compatibility across different clients in your environment. Supported only in S3 File Gateway.</p> <p>MandatorySigning: if you use this option, file gateway only allows connections from SMBv2 or SMBv3 clients that have signing enabled. This option works with SMB clients on Microsoft Windows Vista, Windows Server 2008 or newer.</p> <p>MandatoryEncryption: if you use this option, file gateway only allows connections from SMBv3 clients that have encryption enabled. This option is highly recommended for environments that handle sensitive data. This option works with SMB clients on Microsoft Windows 8, Windows Server 2012 or newer.</p>',
      }),
  ),
})

export type UpdateSMBSecurityStrategyInput = z.infer<typeof UpdateSMBSecurityStrategyInputSchema>

export const UpdateSnapshotScheduleOutputSchema = z
  .object({
    VolumeARN: z
      .intersection(
        VolumeARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the updated storage volume.',
    examples: [
      {
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  })

export type UpdateSnapshotScheduleOutput = z.infer<typeof UpdateSnapshotScheduleOutputSchema>

export const UpdateSnapshotScheduleInputSchema = z
  .object({
    VolumeARN: z.intersection(
      VolumeARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
        }),
    ),
    StartAt: z.intersection(
      HourOfDaySchema,
      z
        .any()
        .meta({
          description:
            'The hour of the day at which the snapshot schedule begins represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
        }),
    ),
    RecurrenceInHours: z.intersection(
      RecurrenceInHoursSchema,
      z
        .any()
        .meta({
          description: 'Frequency of snapshots. Specify the number of hours between snapshots.',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Optional description of the snapshot that overwrites the existing description.',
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
              "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateSnapshotScheduleInput$Description</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$RecurrenceInHours</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$StartAt</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$VolumeARN</a> </p> </li> </ul>',
  })

export type UpdateSnapshotScheduleInput = z.infer<typeof UpdateSnapshotScheduleInputSchema>

export const UpdateVTLDeviceTypeOutputSchema = z
  .object({
    VTLDeviceARN: z
      .intersection(
        VTLDeviceARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the medium changer you have selected.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'UpdateVTLDeviceTypeOutput',
    examples: [
      {
        VTLDeviceARN:
          'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/device/AMZN_SGW-1FAD4876_MEDIACHANGER_00001',
      },
    ],
  })

export type UpdateVTLDeviceTypeOutput = z.infer<typeof UpdateVTLDeviceTypeOutputSchema>

export const DeviceTypeSchema = z.string().min(2).max(50)

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const UpdateVTLDeviceTypeInputSchema = z.object({
  VTLDeviceARN: z.intersection(
    VTLDeviceARNSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the medium changer you want to select.',
      }),
  ),
  DeviceType: z.intersection(
    DeviceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of medium changer you want to select.</p> <p>Valid Values: <code>STK-L700</code> | <code>AWS-Gateway-VTL</code> | <code>IBM-03584L32-0402</code> </p>',
      }),
  ),
})

export type UpdateVTLDeviceTypeInput = z.infer<typeof UpdateVTLDeviceTypeInputSchema>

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

export const postXAmzTargetStorageGateway20130630ActivateGatewayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ActivateGateway'),
  }),
  json: ActivateGatewayInputSchema,
  response: ActivateGatewayOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AddCacheHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.AddCache'),
  }),
  json: AddCacheInputSchema,
  response: AddCacheOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AddTagsToResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.AddTagsToResource'),
  }),
  json: AddTagsToResourceInputSchema,
  response: AddTagsToResourceOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AddUploadBufferHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.AddUploadBuffer'),
  }),
  json: AddUploadBufferInputSchema,
  response: AddUploadBufferOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AddWorkingStorageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.AddWorkingStorage'),
  }),
  json: AddWorkingStorageInputSchema,
  response: AddWorkingStorageOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AssignTapePoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.AssignTapePool'),
  }),
  json: AssignTapePoolInputSchema,
  response: AssignTapePoolOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AssociateFileSystemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.AssociateFileSystem'),
  }),
  json: AssociateFileSystemInputSchema,
  response: AssociateFileSystemOutputSchema,
})

export const postXAmzTargetStorageGateway20130630AttachVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.AttachVolume'),
  }),
  json: AttachVolumeInputSchema,
  response: AttachVolumeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CancelArchivalHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.CancelArchival'),
  }),
  json: CancelArchivalInputSchema,
  response: CancelArchivalOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CancelRetrievalHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.CancelRetrieval'),
  }),
  json: CancelRetrievalInputSchema,
  response: CancelRetrievalOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateCachediSCSIVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.CreateCachediSCSIVolume'),
  }),
  json: CreateCachediSCSIVolumeInputSchema,
  response: CreateCachediSCSIVolumeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateNFSFileShareHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.CreateNFSFileShare'),
  }),
  json: CreateNFSFileShareInputSchema,
  response: CreateNFSFileShareOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateSMBFileShareHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.CreateSMBFileShare'),
  }),
  json: CreateSMBFileShareInputSchema,
  response: CreateSMBFileShareOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.CreateSnapshot'),
  }),
  json: CreateSnapshotInputSchema,
  response: CreateSnapshotOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint'),
    }),
    json: CreateSnapshotFromVolumeRecoveryPointInputSchema,
    response: CreateSnapshotFromVolumeRecoveryPointOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630CreateStorediSCSIVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.CreateStorediSCSIVolume'),
  }),
  json: CreateStorediSCSIVolumeInputSchema,
  response: CreateStorediSCSIVolumeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateTapePoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.CreateTapePool'),
  }),
  json: CreateTapePoolInputSchema,
  response: CreateTapePoolOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateTapeWithBarcodeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.CreateTapeWithBarcode'),
  }),
  json: CreateTapeWithBarcodeInputSchema,
  response: CreateTapeWithBarcodeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630CreateTapesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.CreateTapes'),
  }),
  json: CreateTapesInputSchema,
  response: CreateTapesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy'),
    }),
    json: DeleteAutomaticTapeCreationPolicyInputSchema,
    response: DeleteAutomaticTapeCreationPolicyOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630DeleteBandwidthRateLimitHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DeleteBandwidthRateLimit'),
  }),
  json: DeleteBandwidthRateLimitInputSchema,
  response: DeleteBandwidthRateLimitOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteChapCredentialsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DeleteChapCredentials'),
  }),
  json: DeleteChapCredentialsInputSchema,
  response: DeleteChapCredentialsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteFileShareHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DeleteFileShare'),
  }),
  json: DeleteFileShareInputSchema,
  response: DeleteFileShareOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteGatewayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DeleteGateway'),
  }),
  json: DeleteGatewayInputSchema,
  response: DeleteGatewayOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteSnapshotScheduleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DeleteSnapshotSchedule'),
  }),
  json: DeleteSnapshotScheduleInputSchema,
  response: DeleteSnapshotScheduleOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteTapeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DeleteTape'),
  }),
  json: DeleteTapeInputSchema,
  response: DeleteTapeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteTapeArchiveHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DeleteTapeArchive'),
  }),
  json: DeleteTapeArchiveInputSchema,
  response: DeleteTapeArchiveOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteTapePoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DeleteTapePool'),
  }),
  json: DeleteTapePoolInputSchema,
  response: DeleteTapePoolOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DeleteVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DeleteVolume'),
  }),
  json: DeleteVolumeInputSchema,
  response: DeleteVolumeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.DescribeAvailabilityMonitorTest'),
    }),
    json: DescribeAvailabilityMonitorTestInputSchema,
    response: DescribeAvailabilityMonitorTestOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeBandwidthRateLimit'),
  }),
  json: DescribeBandwidthRateLimitInputSchema,
  response: DescribeBandwidthRateLimitOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.DescribeBandwidthRateLimitSchedule'),
    }),
    json: DescribeBandwidthRateLimitScheduleInputSchema,
    response: DescribeBandwidthRateLimitScheduleOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630DescribeCacheHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeCache'),
  }),
  json: DescribeCacheInputSchema,
  response: DescribeCacheOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeCachediSCSIVolumes'),
  }),
  json: DescribeCachediSCSIVolumesInputSchema,
  response: DescribeCachediSCSIVolumesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeChapCredentialsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeChapCredentials'),
  }),
  json: DescribeChapCredentialsInputSchema,
  response: DescribeChapCredentialsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeFileSystemAssociationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.DescribeFileSystemAssociations'),
    }),
    json: DescribeFileSystemAssociationsInputSchema,
    response: DescribeFileSystemAssociationsOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630DescribeGatewayInformationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeGatewayInformation'),
  }),
  json: DescribeGatewayInformationInputSchema,
  response: DescribeGatewayInformationOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.DescribeMaintenanceStartTime'),
    }),
    json: DescribeMaintenanceStartTimeInputSchema,
    response: DescribeMaintenanceStartTimeOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630DescribeNFSFileSharesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeNFSFileShares'),
  }),
  json: DescribeNFSFileSharesInputSchema,
  response: DescribeNFSFileSharesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeSMBFileSharesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeSMBFileShares'),
  }),
  json: DescribeSMBFileSharesInputSchema,
  response: DescribeSMBFileSharesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeSMBSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeSMBSettings'),
  }),
  json: DescribeSMBSettingsInputSchema,
  response: DescribeSMBSettingsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeSnapshotScheduleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeSnapshotSchedule'),
  }),
  json: DescribeSnapshotScheduleInputSchema,
  response: DescribeSnapshotScheduleOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeStorediSCSIVolumes'),
  }),
  json: DescribeStorediSCSIVolumesInputSchema,
  response: DescribeStorediSCSIVolumesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeTapeArchivesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeTapeArchives'),
  }),
  json: DescribeTapeArchivesInputSchema,
  response: DescribeTapeArchivesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeTapeRecoveryPoints'),
  }),
  json: DescribeTapeRecoveryPointsInputSchema,
  response: DescribeTapeRecoveryPointsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeTapesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeTapes'),
  }),
  json: DescribeTapesInputSchema,
  response: DescribeTapesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeUploadBufferHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeUploadBuffer'),
  }),
  json: DescribeUploadBufferInputSchema,
  response: DescribeUploadBufferOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeVTLDevicesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeVTLDevices'),
  }),
  json: DescribeVTLDevicesInputSchema,
  response: DescribeVTLDevicesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DescribeWorkingStorageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DescribeWorkingStorage'),
  }),
  json: DescribeWorkingStorageInputSchema,
  response: DescribeWorkingStorageOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DetachVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DetachVolume'),
  }),
  json: DetachVolumeInputSchema,
  response: DetachVolumeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DisableGatewayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DisableGateway'),
  }),
  json: DisableGatewayInputSchema,
  response: DisableGatewayOutputSchema,
})

export const postXAmzTargetStorageGateway20130630DisassociateFileSystemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.DisassociateFileSystem'),
  }),
  json: DisassociateFileSystemInputSchema,
  response: DisassociateFileSystemOutputSchema,
})

export const postXAmzTargetStorageGateway20130630JoinDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.JoinDomain'),
  }),
  json: JoinDomainInputSchema,
  response: JoinDomainOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.ListAutomaticTapeCreationPolicies'),
    }),
    json: ListAutomaticTapeCreationPoliciesInputSchema,
    response: ListAutomaticTapeCreationPoliciesOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630ListFileSharesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ListFileShares'),
  }),
  json: ListFileSharesInputSchema,
  response: ListFileSharesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListFileSystemAssociationsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ListFileSystemAssociations'),
  }),
  json: ListFileSystemAssociationsInputSchema,
  response: ListFileSystemAssociationsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListGatewaysHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ListGateways'),
  }),
  json: ListGatewaysInputSchema,
  response: ListGatewaysOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListLocalDisksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ListLocalDisks'),
  }),
  json: ListLocalDisksInputSchema,
  response: ListLocalDisksOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListTagsForResourceHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListTapePoolsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ListTapePools'),
  }),
  json: ListTapePoolsInputSchema,
  response: ListTapePoolsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListTapesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ListTapes'),
  }),
  json: ListTapesInputSchema,
  response: ListTapesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListVolumeInitiatorsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ListVolumeInitiators'),
  }),
  json: ListVolumeInitiatorsInputSchema,
  response: ListVolumeInitiatorsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListVolumeRecoveryPointsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ListVolumeRecoveryPoints'),
  }),
  json: ListVolumeRecoveryPointsInputSchema,
  response: ListVolumeRecoveryPointsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ListVolumesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ListVolumes'),
  }),
  json: ListVolumesInputSchema,
  response: ListVolumesOutputSchema,
})

export const postXAmzTargetStorageGateway20130630NotifyWhenUploadedHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.NotifyWhenUploaded'),
  }),
  json: NotifyWhenUploadedInputSchema,
  response: NotifyWhenUploadedOutputSchema,
})

export const postXAmzTargetStorageGateway20130630RefreshCacheHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.RefreshCache'),
  }),
  json: RefreshCacheInputSchema,
  response: RefreshCacheOutputSchema,
})

export const postXAmzTargetStorageGateway20130630RemoveTagsFromResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.RemoveTagsFromResource'),
  }),
  json: RemoveTagsFromResourceInputSchema,
  response: RemoveTagsFromResourceOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ResetCacheHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ResetCache'),
  }),
  json: ResetCacheInputSchema,
  response: ResetCacheOutputSchema,
})

export const postXAmzTargetStorageGateway20130630RetrieveTapeArchiveHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.RetrieveTapeArchive'),
  }),
  json: RetrieveTapeArchiveInputSchema,
  response: RetrieveTapeArchiveOutputSchema,
})

export const postXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.RetrieveTapeRecoveryPoint'),
  }),
  json: RetrieveTapeRecoveryPointInputSchema,
  response: RetrieveTapeRecoveryPointOutputSchema,
})

export const postXAmzTargetStorageGateway20130630SetLocalConsolePasswordHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.SetLocalConsolePassword'),
  }),
  json: SetLocalConsolePasswordInputSchema,
  response: SetLocalConsolePasswordOutputSchema,
})

export const postXAmzTargetStorageGateway20130630SetSMBGuestPasswordHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.SetSMBGuestPassword'),
  }),
  json: SetSMBGuestPasswordInputSchema,
  response: SetSMBGuestPasswordOutputSchema,
})

export const postXAmzTargetStorageGateway20130630ShutdownGatewayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.ShutdownGateway'),
  }),
  json: ShutdownGatewayInputSchema,
  response: ShutdownGatewayOutputSchema,
})

export const postXAmzTargetStorageGateway20130630StartAvailabilityMonitorTestHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.StartAvailabilityMonitorTest'),
    }),
    json: StartAvailabilityMonitorTestInputSchema,
    response: StartAvailabilityMonitorTestOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630StartGatewayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.StartGateway'),
  }),
  json: StartGatewayInputSchema,
  response: StartGatewayOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy'),
    }),
    json: UpdateAutomaticTapeCreationPolicyInputSchema,
    response: UpdateAutomaticTapeCreationPolicyOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateBandwidthRateLimit'),
  }),
  json: UpdateBandwidthRateLimitInputSchema,
  response: UpdateBandwidthRateLimitOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.UpdateBandwidthRateLimitSchedule'),
    }),
    json: UpdateBandwidthRateLimitScheduleInputSchema,
    response: UpdateBandwidthRateLimitScheduleOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630UpdateChapCredentialsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateChapCredentials'),
  }),
  json: UpdateChapCredentialsInputSchema,
  response: UpdateChapCredentialsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateFileSystemAssociationHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.UpdateFileSystemAssociation'),
    }),
    json: UpdateFileSystemAssociationInputSchema,
    response: UpdateFileSystemAssociationOutputSchema,
  },
)

export const postXAmzTargetStorageGateway20130630UpdateGatewayInformationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateGatewayInformation'),
  }),
  json: UpdateGatewayInformationInputSchema,
  response: UpdateGatewayInformationOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateGatewaySoftwareNow'),
  }),
  json: UpdateGatewaySoftwareNowInputSchema,
  response: UpdateGatewaySoftwareNowOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateMaintenanceStartTime'),
  }),
  json: UpdateMaintenanceStartTimeInputSchema,
  response: UpdateMaintenanceStartTimeOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateNFSFileShareHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateNFSFileShare'),
  }),
  json: UpdateNFSFileShareInputSchema,
  response: UpdateNFSFileShareOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateSMBFileShareHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateSMBFileShare'),
  }),
  json: UpdateSMBFileShareInputSchema,
  response: UpdateSMBFileShareOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.UpdateSMBFileShareVisibility'),
    }),
    json: UpdateSMBFileShareVisibilityInputSchema,
    response: UpdateSMBFileShareVisibilityOutputSchema,
  })

export const postXAmzTargetStorageGateway20130630UpdateSMBLocalGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateSMBLocalGroups'),
  }),
  json: UpdateSMBLocalGroupsInputSchema,
  response: UpdateSMBLocalGroupsOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateSMBSecurityStrategy'),
  }),
  json: UpdateSMBSecurityStrategyInputSchema,
  response: UpdateSMBSecurityStrategyOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateSnapshotScheduleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateSnapshotSchedule'),
  }),
  json: UpdateSnapshotScheduleInputSchema,
  response: UpdateSnapshotScheduleOutputSchema,
})

export const postXAmzTargetStorageGateway20130630UpdateVTLDeviceTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StorageGateway_20130630.UpdateVTLDeviceType'),
  }),
  json: UpdateVTLDeviceTypeInputSchema,
  response: UpdateVTLDeviceTypeOutputSchema,
})
