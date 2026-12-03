import { Type, type Static } from 'typebox'

export const StringSchema = Type.String({ pattern: '[\\w :+=./\\\\-]*' })

export type String = Static<typeof StringSchema>

export const AddTagsToResourceResponseSchema = Type.Object({
  Status: Type.Intersect([StringSchema, Type.Any({ description: 'The status of the operation.' })]),
})

export type AddTagsToResourceResponse = Static<typeof AddTagsToResourceResponseSchema>

export const TagKeySchema = Type.String({ minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
  },
  {
    description:
      'A key-value pair that identifies or specifies metadata about an AWS CloudHSM resource.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema)

export type TagList = Static<typeof TagListSchema>

export const AddTagsToResourceRequestSchema = Type.Object({
  ResourceArn: Type.Intersect([
    StringSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the AWS CloudHSM resource to tag.',
    }),
  ]),
  TagList: Type.Intersect([TagListSchema, Type.Any({ description: 'One or more tags.' })]),
})

export type AddTagsToResourceRequest = Static<typeof AddTagsToResourceRequestSchema>

export const CloudHsmServiceExceptionSchema = Type.Any()

export type CloudHsmServiceException = Static<typeof CloudHsmServiceExceptionSchema>

export const CloudHsmInternalExceptionSchema = Type.Any()

export type CloudHsmInternalException = Static<typeof CloudHsmInternalExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any()

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const HapgArnSchema = Type.String({
  pattern: 'arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:hapg-[0-9a-f]{8}',
})

export type HapgArn = Static<typeof HapgArnSchema>

export const CreateHapgResponseSchema = Type.Object(
  {
    HapgArn: Type.Optional(
      Type.Intersect([
        HapgArnSchema,
        Type.Any({ description: 'The ARN of the high-availability partition group.' }),
      ]),
    ),
  },
  { description: 'Contains the output of the <a>CreateHAPartitionGroup</a> action.' },
)

export type CreateHapgResponse = Static<typeof CreateHapgResponseSchema>

export const LabelSchema = Type.String({ pattern: '[a-zA-Z0-9_.-]{1,64}' })

export type Label = Static<typeof LabelSchema>

export const CreateHapgRequestSchema = Type.Object(
  {
    Label: Type.Intersect([
      LabelSchema,
      Type.Any({ description: 'The label of the new high-availability partition group.' }),
    ]),
  },
  { description: 'Contains the inputs for the <a>CreateHapgRequest</a> action.' },
)

export type CreateHapgRequest = Static<typeof CreateHapgRequestSchema>

export const HsmArnSchema = Type.String({
  pattern: 'arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:hsm-[0-9a-f]{8}',
  description: 'An ARN that identifies an HSM.',
})

export type HsmArn = Static<typeof HsmArnSchema>

export const CreateHsmResponseSchema = Type.Object(
  {
    HsmArn: Type.Optional(
      Type.Intersect([HsmArnSchema, Type.Any({ description: 'The ARN of the HSM.' })]),
    ),
  },
  { description: 'Contains the output of the <code>CreateHsm</code> operation.' },
)

export type CreateHsmResponse = Static<typeof CreateHsmResponseSchema>

export const SubnetIdSchema = Type.String({ pattern: 'subnet-[0-9a-f]{8}' })

export type SubnetId = Static<typeof SubnetIdSchema>

export const SshKeySchema = Type.String({ pattern: '[a-zA-Z0-9+/= ._:\\\\@-]*' })

export type SshKey = Static<typeof SshKeySchema>

export const IpAddressSchema = Type.String({ pattern: '\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}' })

export type IpAddress = Static<typeof IpAddressSchema>

export const IamRoleArnSchema = Type.String({
  pattern: 'arn:aws(-iso)?:iam::[0-9]{12}:role/[a-zA-Z0-9_\\+=,\\.\\-@]{1,64}',
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const ExternalIdSchema = Type.String({ pattern: '[\\w :+=./-]*' })

export type ExternalId = Static<typeof ExternalIdSchema>

export const SubscriptionTypeSchema = Type.Literal('PRODUCTION', {
  description:
    '<p>Specifies the type of subscription for the HSM.</p> <ul> <li> <p> <b>PRODUCTION</b> - The HSM is being used in a production environment.</p> </li> <li> <p> <b>TRIAL</b> - The HSM is being used in a product trial.</p> </li> </ul>',
})

export type SubscriptionType = Static<typeof SubscriptionTypeSchema>

export const ClientTokenSchema = Type.String({ pattern: '[a-zA-Z0-9]{1,64}' })

export type ClientToken = Static<typeof ClientTokenSchema>

export const CreateHsmRequestSchema = Type.Object(
  {
    SubnetId: Type.Intersect([
      SubnetIdSchema,
      Type.Any({
        description: 'The identifier of the subnet in your VPC in which to place the HSM.',
      }),
    ]),
    SshKey: Type.Intersect([
      SshKeySchema,
      Type.Any({ description: 'The SSH public key to install on the HSM.' }),
    ]),
    EniIp: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            "<p>The IP address to assign to the HSM's ENI.</p> <p>If an IP address is not specified, an IP address will be randomly chosen from the CIDR range of the subnet.</p>",
        }),
      ]),
    ),
    IamRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The ARN of an IAM role to enable the AWS CloudHSM service to allocate an ENI on your behalf.',
      }),
    ]),
    ExternalId: Type.Optional(
      Type.Intersect([
        ExternalIdSchema,
        Type.Any({ description: 'The external ID from <code>IamRoleArn</code>, if present.' }),
      ]),
    ),
    SubscriptionType: SubscriptionTypeSchema,
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A user-defined token to ensure idempotence. Subsequent calls to this operation with the same token will be ignored.',
        }),
      ]),
    ),
    SyslogIp: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            'The IP address for the syslog monitoring server. The AWS CloudHSM service only supports one syslog monitoring server.',
        }),
      ]),
    ),
  },
  { description: 'Contains the inputs for the <code>CreateHsm</code> operation.' },
)

export type CreateHsmRequest = Static<typeof CreateHsmRequestSchema>

export const ClientArnSchema = Type.String({
  pattern: 'arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:client-[0-9a-f]{8}',
})

export type ClientArn = Static<typeof ClientArnSchema>

export const CreateLunaClientResponseSchema = Type.Object(
  {
    ClientArn: Type.Optional(
      Type.Intersect([ClientArnSchema, Type.Any({ description: 'The ARN of the client.' })]),
    ),
  },
  { description: 'Contains the output of the <a>CreateLunaClient</a> action.' },
)

export type CreateLunaClientResponse = Static<typeof CreateLunaClientResponseSchema>

export const ClientLabelSchema = Type.String({ pattern: '[a-zA-Z0-9_.-]{2,64}' })

export type ClientLabel = Static<typeof ClientLabelSchema>

export const CertificateSchema = Type.String({
  pattern: '[\\w :+=./\\n-]*',
  minLength: 600,
  maxLength: 2400,
})

export type Certificate = Static<typeof CertificateSchema>

export const CreateLunaClientRequestSchema = Type.Object(
  {
    Label: Type.Optional(
      Type.Intersect([ClientLabelSchema, Type.Any({ description: 'The label for the client.' })]),
    ),
    Certificate: Type.Intersect([
      CertificateSchema,
      Type.Any({
        description:
          'The contents of a Base64-Encoded X.509 v3 certificate to be installed on the HSMs used by this client.',
      }),
    ]),
  },
  { description: 'Contains the inputs for the <a>CreateLunaClient</a> action.' },
)

export type CreateLunaClientRequest = Static<typeof CreateLunaClientRequestSchema>

export const DeleteHapgResponseSchema = Type.Object(
  {
    Status: Type.Intersect([StringSchema, Type.Any({ description: 'The status of the action.' })]),
  },
  { description: 'Contains the output of the <a>DeleteHapg</a> action.' },
)

export type DeleteHapgResponse = Static<typeof DeleteHapgResponseSchema>

export const DeleteHapgRequestSchema = Type.Object(
  {
    HapgArn: Type.Intersect([
      HapgArnSchema,
      Type.Any({ description: 'The ARN of the high-availability partition group to delete.' }),
    ]),
  },
  { description: 'Contains the inputs for the <a>DeleteHapg</a> action.' },
)

export type DeleteHapgRequest = Static<typeof DeleteHapgRequestSchema>

export const DeleteHsmResponseSchema = Type.Object(
  {
    Status: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The status of the operation.' }),
    ]),
  },
  { description: 'Contains the output of the <a>DeleteHsm</a> operation.' },
)

export type DeleteHsmResponse = Static<typeof DeleteHsmResponseSchema>

export const DeleteHsmRequestSchema = Type.Object(
  {
    HsmArn: Type.Intersect([
      HsmArnSchema,
      Type.Any({ description: 'The ARN of the HSM to delete.' }),
    ]),
  },
  { description: 'Contains the inputs for the <a>DeleteHsm</a> operation.' },
)

export type DeleteHsmRequest = Static<typeof DeleteHsmRequestSchema>

export const DeleteLunaClientResponseSchema = Type.Object({
  Status: Type.Intersect([StringSchema, Type.Any({ description: 'The status of the action.' })]),
})

export type DeleteLunaClientResponse = Static<typeof DeleteLunaClientResponseSchema>

export const DeleteLunaClientRequestSchema = Type.Object({
  ClientArn: Type.Intersect([
    ClientArnSchema,
    Type.Any({ description: 'The ARN of the client to delete.' }),
  ]),
})

export type DeleteLunaClientRequest = Static<typeof DeleteLunaClientRequestSchema>

export const HsmListSchema = Type.Array(HsmArnSchema, {
  description: 'Contains a list of ARNs that identify the HSMs.',
})

export type HsmList = Static<typeof HsmListSchema>

export const TimestampSchema = Type.String({ pattern: '\\d*' })

export type Timestamp = Static<typeof TimestampSchema>

export const PartitionSerialSchema = Type.String({ pattern: '\\d{6,12}' })

export type PartitionSerial = Static<typeof PartitionSerialSchema>

export const PartitionSerialListSchema = Type.Array(PartitionSerialSchema)

export type PartitionSerialList = Static<typeof PartitionSerialListSchema>

export const CloudHsmObjectStateSchema = Type.Union([
  Type.Literal('READY'),
  Type.Literal('UPDATING'),
  Type.Literal('DEGRADED'),
])

export type CloudHsmObjectState = Static<typeof CloudHsmObjectStateSchema>

export const DescribeHapgResponseSchema = Type.Object(
  {
    HapgArn: Type.Optional(
      Type.Intersect([
        HapgArnSchema,
        Type.Any({ description: 'The ARN of the high-availability partition group.' }),
      ]),
    ),
    HapgSerial: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The serial number of the high-availability partition group.' }),
      ]),
    ),
    HsmsLastActionFailed: Type.Optional(
      Type.Intersect([HsmListSchema, Type.Any({ description: '<p/>' })]),
    ),
    HsmsPendingDeletion: Type.Optional(
      Type.Intersect([HsmListSchema, Type.Any({ description: '<p/>' })]),
    ),
    HsmsPendingRegistration: Type.Optional(
      Type.Intersect([HsmListSchema, Type.Any({ description: '<p/>' })]),
    ),
    Label: Type.Optional(
      Type.Intersect([
        LabelSchema,
        Type.Any({ description: 'The label for the high-availability partition group.' }),
      ]),
    ),
    LastModifiedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time the high-availability partition group was last modified.',
        }),
      ]),
    ),
    PartitionSerialList: Type.Optional(
      Type.Intersect([
        PartitionSerialListSchema,
        Type.Any({
          description:
            'The list of partition serial numbers that belong to the high-availability partition group.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CloudHsmObjectStateSchema,
        Type.Any({ description: 'The state of the high-availability partition group.' }),
      ]),
    ),
  },
  { description: 'Contains the output of the <a>DescribeHapg</a> action.' },
)

export type DescribeHapgResponse = Static<typeof DescribeHapgResponseSchema>

export const DescribeHapgRequestSchema = Type.Object(
  {
    HapgArn: Type.Intersect([
      HapgArnSchema,
      Type.Any({ description: 'The ARN of the high-availability partition group to describe.' }),
    ]),
  },
  { description: 'Contains the inputs for the <a>DescribeHapg</a> action.' },
)

export type DescribeHapgRequest = Static<typeof DescribeHapgRequestSchema>

export const HsmStatusSchema = Type.Union([
  Type.Literal('PENDING'),
  Type.Literal('RUNNING'),
  Type.Literal('UPDATING'),
  Type.Literal('SUSPENDED'),
  Type.Literal('TERMINATING'),
  Type.Literal('TERMINATED'),
  Type.Literal('DEGRADED'),
])

export type HsmStatus = Static<typeof HsmStatusSchema>

export const AZSchema = Type.String({ pattern: '[a-zA-Z0-9\\-]*' })

export type AZ = Static<typeof AZSchema>

export const EniIdSchema = Type.String({ pattern: 'eni-[0-9a-f]{8}' })

export type EniId = Static<typeof EniIdSchema>

export const VpcIdSchema = Type.String({ pattern: 'vpc-[0-9a-f]{8}' })

export type VpcId = Static<typeof VpcIdSchema>

export const HsmSerialNumberSchema = Type.String({ pattern: '\\d{1,16}' })

export type HsmSerialNumber = Static<typeof HsmSerialNumberSchema>

export const PartitionArnSchema = Type.String({
  pattern:
    'arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:hsm-[0-9a-f]{8}/partition-[0-9]{6,12}',
})

export type PartitionArn = Static<typeof PartitionArnSchema>

export const PartitionListSchema = Type.Array(PartitionArnSchema)

export type PartitionList = Static<typeof PartitionListSchema>

export const DescribeHsmResponseSchema = Type.Object(
  {
    HsmArn: Type.Optional(
      Type.Intersect([HsmArnSchema, Type.Any({ description: 'The ARN of the HSM.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([HsmStatusSchema, Type.Any({ description: 'The status of the HSM.' })]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Contains additional information about the status of the HSM.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        AZSchema,
        Type.Any({ description: 'The Availability Zone that the HSM is in.' }),
      ]),
    ),
    EniId: Type.Optional(
      Type.Intersect([
        EniIdSchema,
        Type.Any({
          description: 'The identifier of the elastic network interface (ENI) attached to the HSM.',
        }),
      ]),
    ),
    EniIp: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({ description: "The IP address assigned to the HSM's ENI." }),
      ]),
    ),
    SubscriptionType: Type.Optional(SubscriptionTypeSchema),
    SubscriptionStartDate: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The subscription start date.' })]),
    ),
    SubscriptionEndDate: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The subscription end date.' })]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({ description: 'The identifier of the VPC that the HSM is in.' }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({ description: 'The identifier of the subnet that the HSM is in.' }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({ description: 'The ARN of the IAM role assigned to the HSM.' }),
      ]),
    ),
    SerialNumber: Type.Optional(
      Type.Intersect([
        HsmSerialNumberSchema,
        Type.Any({ description: 'The serial number of the HSM.' }),
      ]),
    ),
    VendorName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the HSM vendor.' })]),
    ),
    HsmType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The HSM model type.' })]),
    ),
    SoftwareVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The HSM software version.' })]),
    ),
    SshPublicKey: Type.Optional(
      Type.Intersect([SshKeySchema, Type.Any({ description: 'The public SSH key.' })]),
    ),
    SshKeyLastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the SSH key was last updated.' }),
      ]),
    ),
    ServerCertUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URI of the certificate server.' }),
      ]),
    ),
    ServerCertLastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the server certificate was last updated.',
        }),
      ]),
    ),
    Partitions: Type.Optional(
      Type.Intersect([
        PartitionListSchema,
        Type.Any({ description: 'The list of partitions on the HSM.' }),
      ]),
    ),
  },
  { description: 'Contains the output of the <a>DescribeHsm</a> operation.' },
)

export type DescribeHsmResponse = Static<typeof DescribeHsmResponseSchema>

export const DescribeHsmRequestSchema = Type.Object(
  {
    HsmArn: Type.Optional(
      Type.Intersect([
        HsmArnSchema,
        Type.Any({
          description:
            'The ARN of the HSM. Either the <code>HsmArn</code> or the <code>SerialNumber</code> parameter must be specified.',
        }),
      ]),
    ),
    HsmSerialNumber: Type.Optional(
      Type.Intersect([
        HsmSerialNumberSchema,
        Type.Any({
          description:
            'The serial number of the HSM. Either the <code>HsmArn</code> or the <code>HsmSerialNumber</code> parameter must be specified.',
        }),
      ]),
    ),
  },
  { description: 'Contains the inputs for the <a>DescribeHsm</a> operation.' },
)

export type DescribeHsmRequest = Static<typeof DescribeHsmRequestSchema>

export const CertificateFingerprintSchema = Type.String({
  pattern: '([0-9a-fA-F][0-9a-fA-F]:){15}[0-9a-fA-F][0-9a-fA-F]',
})

export type CertificateFingerprint = Static<typeof CertificateFingerprintSchema>

export const DescribeLunaClientResponseSchema = Type.Object({
  ClientArn: Type.Optional(
    Type.Intersect([ClientArnSchema, Type.Any({ description: 'The ARN of the client.' })]),
  ),
  Certificate: Type.Optional(
    Type.Intersect([
      CertificateSchema,
      Type.Any({ description: 'The certificate installed on the HSMs used by this client.' }),
    ]),
  ),
  CertificateFingerprint: Type.Optional(
    Type.Intersect([
      CertificateFingerprintSchema,
      Type.Any({ description: 'The certificate fingerprint.' }),
    ]),
  ),
  LastModifiedTimestamp: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time the client was last modified.' }),
    ]),
  ),
  Label: Type.Optional(
    Type.Intersect([LabelSchema, Type.Any({ description: 'The label of the client.' })]),
  ),
})

export type DescribeLunaClientResponse = Static<typeof DescribeLunaClientResponseSchema>

export const DescribeLunaClientRequestSchema = Type.Object({
  ClientArn: Type.Optional(
    Type.Intersect([ClientArnSchema, Type.Any({ description: 'The ARN of the client.' })]),
  ),
  CertificateFingerprint: Type.Optional(
    Type.Intersect([
      CertificateFingerprintSchema,
      Type.Any({ description: 'The certificate fingerprint.' }),
    ]),
  ),
})

export type DescribeLunaClientRequest = Static<typeof DescribeLunaClientRequestSchema>

export const GetConfigResponseSchema = Type.Object({
  ConfigType: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The type of credentials.' })]),
  ),
  ConfigFile: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The chrystoki.conf configuration file.' }),
    ]),
  ),
  ConfigCred: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The certificate file containing the server.pem files of the HSMs.',
      }),
    ]),
  ),
})

export type GetConfigResponse = Static<typeof GetConfigResponseSchema>

export const ClientVersionSchema = Type.Union([Type.Literal('5.1'), Type.Literal('5.3')])

export type ClientVersion = Static<typeof ClientVersionSchema>

export const HapgListSchema = Type.Array(HapgArnSchema)

export type HapgList = Static<typeof HapgListSchema>

export const GetConfigRequestSchema = Type.Object({
  ClientArn: Type.Intersect([ClientArnSchema, Type.Any({ description: 'The ARN of the client.' })]),
  ClientVersion: Type.Intersect([
    ClientVersionSchema,
    Type.Any({ description: 'The client version.' }),
  ]),
  HapgList: Type.Intersect([
    HapgListSchema,
    Type.Any({
      description:
        'A list of ARNs that identify the high-availability partition groups that are associated with the client.',
    }),
  ]),
})

export type GetConfigRequest = Static<typeof GetConfigRequestSchema>

export const AZListSchema = Type.Array(AZSchema)

export type AZList = Static<typeof AZListSchema>

export const ListAvailableZonesResponseSchema = Type.Object({
  AZList: Type.Optional(
    Type.Intersect([
      AZListSchema,
      Type.Any({
        description: 'The list of Availability Zones that have available AWS CloudHSM capacity.',
      }),
    ]),
  ),
})

export type ListAvailableZonesResponse = Static<typeof ListAvailableZonesResponseSchema>

export const ListAvailableZonesRequestSchema = Type.Object(
  {},
  { description: 'Contains the inputs for the <a>ListAvailableZones</a> action.' },
)

export type ListAvailableZonesRequest = Static<typeof ListAvailableZonesRequestSchema>

export const PaginationTokenSchema = Type.String({ pattern: '[a-zA-Z0-9+/]*' })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListHapgsResponseSchema = Type.Object({
  HapgList: Type.Intersect([
    HapgListSchema,
    Type.Any({ description: 'The list of high-availability partition groups.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'If not null, more results are available. Pass this value to <code>ListHapgs</code> to retrieve the next set of items.',
      }),
    ]),
  ),
})

export type ListHapgsResponse = Static<typeof ListHapgsResponseSchema>

export const ListHapgsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The <code>NextToken</code> value from a previous call to <code>ListHapgs</code>. Pass null if this is the first call.',
      }),
    ]),
  ),
})

export type ListHapgsRequest = Static<typeof ListHapgsRequestSchema>

export const ListHsmsResponseSchema = Type.Object(
  {
    HsmList: Type.Optional(
      Type.Intersect([
        HsmListSchema,
        Type.Any({ description: 'The list of ARNs that identify the HSMs.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If not null, more results are available. Pass this value to <code>ListHsms</code> to retrieve the next set of items.',
        }),
      ]),
    ),
  },
  { description: 'Contains the output of the <code>ListHsms</code> operation.' },
)

export type ListHsmsResponse = Static<typeof ListHsmsResponseSchema>

export const ListHsmsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The <code>NextToken</code> value from a previous call to <code>ListHsms</code>. Pass null if this is the first call.',
      }),
    ]),
  ),
})

export type ListHsmsRequest = Static<typeof ListHsmsRequestSchema>

export const ClientListSchema = Type.Array(ClientArnSchema)

export type ClientList = Static<typeof ClientListSchema>

export const ListLunaClientsResponseSchema = Type.Object({
  ClientList: Type.Intersect([ClientListSchema, Type.Any({ description: 'The list of clients.' })]),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'If not null, more results are available. Pass this to <code>ListLunaClients</code> to retrieve the next set of items.',
      }),
    ]),
  ),
})

export type ListLunaClientsResponse = Static<typeof ListLunaClientsResponseSchema>

export const ListLunaClientsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The <code>NextToken</code> value from a previous call to <code>ListLunaClients</code>. Pass null if this is the first call.',
      }),
    ]),
  ),
})

export type ListLunaClientsRequest = Static<typeof ListLunaClientsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  TagList: Type.Intersect([TagListSchema, Type.Any({ description: 'One or more tags.' })]),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object({
  ResourceArn: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the AWS CloudHSM resource.' }),
  ]),
})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ModifyHapgResponseSchema = Type.Object({
  HapgArn: Type.Optional(
    Type.Intersect([
      HapgArnSchema,
      Type.Any({ description: 'The ARN of the high-availability partition group.' }),
    ]),
  ),
})

export type ModifyHapgResponse = Static<typeof ModifyHapgResponseSchema>

export const ModifyHapgRequestSchema = Type.Object({
  HapgArn: Type.Intersect([
    HapgArnSchema,
    Type.Any({ description: 'The ARN of the high-availability partition group to modify.' }),
  ]),
  Label: Type.Optional(
    Type.Intersect([
      LabelSchema,
      Type.Any({ description: 'The new label for the high-availability partition group.' }),
    ]),
  ),
  PartitionSerialList: Type.Optional(
    Type.Intersect([
      PartitionSerialListSchema,
      Type.Any({
        description:
          'The list of partition serial numbers to make members of the high-availability partition group.',
      }),
    ]),
  ),
})

export type ModifyHapgRequest = Static<typeof ModifyHapgRequestSchema>

export const ModifyHsmResponseSchema = Type.Object(
  {
    HsmArn: Type.Optional(
      Type.Intersect([HsmArnSchema, Type.Any({ description: 'The ARN of the HSM.' })]),
    ),
  },
  { description: 'Contains the output of the <a>ModifyHsm</a> operation.' },
)

export type ModifyHsmResponse = Static<typeof ModifyHsmResponseSchema>

export const ModifyHsmRequestSchema = Type.Object(
  {
    HsmArn: Type.Intersect([
      HsmArnSchema,
      Type.Any({ description: 'The ARN of the HSM to modify.' }),
    ]),
    SubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({
          description:
            'The new identifier of the subnet that the HSM is in. The new subnet must be in the same Availability Zone as the current subnet.',
        }),
      ]),
    ),
    EniIp: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            '<p>The new IP address for the elastic network interface (ENI) attached to the HSM.</p> <p>If the HSM is moved to a different subnet, and an IP address is not specified, an IP address will be randomly chosen from the CIDR range of the new subnet.</p>',
        }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([IamRoleArnSchema, Type.Any({ description: 'The new IAM role ARN.' })]),
    ),
    ExternalId: Type.Optional(
      Type.Intersect([ExternalIdSchema, Type.Any({ description: 'The new external ID.' })]),
    ),
    SyslogIp: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            'The new IP address for the syslog monitoring server. The AWS CloudHSM service only supports one syslog monitoring server.',
        }),
      ]),
    ),
  },
  { description: 'Contains the inputs for the <a>ModifyHsm</a> operation.' },
)

export type ModifyHsmRequest = Static<typeof ModifyHsmRequestSchema>

export const ModifyLunaClientResponseSchema = Type.Object({
  ClientArn: Type.Optional(
    Type.Intersect([ClientArnSchema, Type.Any({ description: 'The ARN of the client.' })]),
  ),
})

export type ModifyLunaClientResponse = Static<typeof ModifyLunaClientResponseSchema>

export const ModifyLunaClientRequestSchema = Type.Object({
  ClientArn: Type.Intersect([ClientArnSchema, Type.Any({ description: 'The ARN of the client.' })]),
  Certificate: Type.Intersect([
    CertificateSchema,
    Type.Any({ description: 'The new certificate for the client.' }),
  ]),
})

export type ModifyLunaClientRequest = Static<typeof ModifyLunaClientRequestSchema>

export const RemoveTagsFromResourceResponseSchema = Type.Object({
  Status: Type.Intersect([StringSchema, Type.Any({ description: 'The status of the operation.' })]),
})

export type RemoveTagsFromResourceResponse = Static<typeof RemoveTagsFromResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema)

export type TagKeyList = Static<typeof TagKeyListSchema>

export const RemoveTagsFromResourceRequestSchema = Type.Object({
  ResourceArn: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the AWS CloudHSM resource.' }),
  ]),
  TagKeyList: Type.Intersect([
    TagKeyListSchema,
    Type.Any({
      description:
        '<p>The tag key or keys to remove.</p> <p>Specify only the tag key to remove (not the value). To overwrite the value for an existing tag, use <a>AddTagsToResource</a>.</p>',
    }),
  ]),
})

export type RemoveTagsFromResourceRequest = Static<typeof RemoveTagsFromResourceRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
