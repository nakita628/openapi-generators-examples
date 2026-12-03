import { t } from 'elysia'

export const StringSchema = t.String({ pattern: '[\\w :+=./\\\\-]*' })

export const AddTagsToResourceResponseSchema = t.Object({
  Status: t.Intersect([StringSchema, t.Unknown()]),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A key-value pair that identifies or specifies metadata about an AWS CloudHSM resource.',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const AddTagsToResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
    TagList: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'AddTagsToResourceRequest' },
)

export const CloudHsmServiceExceptionSchema = t.Unknown()

export const CloudHsmInternalExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const HapgArnSchema = t.String({
  pattern: 'arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:hapg-[0-9a-f]{8}',
})

export const CreateHapgResponseSchema = t.Object(
  { HapgArn: t.Optional(t.Intersect([HapgArnSchema, t.Unknown()])) },
  { description: 'Contains the output of the <a>CreateHAPartitionGroup</a> action.' },
)

export const LabelSchema = t.String({ pattern: '[a-zA-Z0-9_.-]{1,64}' })

export const CreateHapgRequestSchema = t.Object(
  { Label: t.Intersect([LabelSchema, t.Unknown()]) },
  {
    title: 'CreateHapgRequest',
    description: 'Contains the inputs for the <a>CreateHapgRequest</a> action.',
  },
)

export const HsmArnSchema = t.String({
  pattern: 'arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:hsm-[0-9a-f]{8}',
  description: 'An ARN that identifies an HSM.',
})

export const CreateHsmResponseSchema = t.Object(
  { HsmArn: t.Optional(t.Intersect([HsmArnSchema, t.Unknown()])) },
  { description: 'Contains the output of the <code>CreateHsm</code> operation.' },
)

export const SubnetIdSchema = t.String({ pattern: 'subnet-[0-9a-f]{8}' })

export const SshKeySchema = t.String({ pattern: '[a-zA-Z0-9+/= ._:\\\\@-]*' })

export const IpAddressSchema = t.String({ pattern: '\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}' })

export const IamRoleArnSchema = t.String({
  pattern: 'arn:aws(-iso)?:iam::[0-9]{12}:role/[a-zA-Z0-9_\\+=,\\.\\-@]{1,64}',
})

export const ExternalIdSchema = t.String({ pattern: '[\\w :+=./-]*' })

export const SubscriptionTypeSchema = t.Literal('PRODUCTION', {
  description:
    '<p>Specifies the type of subscription for the HSM.</p> <ul> <li> <p> <b>PRODUCTION</b> - The HSM is being used in a production environment.</p> </li> <li> <p> <b>TRIAL</b> - The HSM is being used in a product trial.</p> </li> </ul>',
})

export const ClientTokenSchema = t.String({ pattern: '[a-zA-Z0-9]{1,64}' })

export const CreateHsmRequestSchema = t.Object(
  {
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    SshKey: t.Intersect([SshKeySchema, t.Unknown()]),
    EniIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    IamRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    ExternalId: t.Optional(t.Intersect([ExternalIdSchema, t.Unknown()])),
    SubscriptionType: SubscriptionTypeSchema,
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    SyslogIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
  },
  {
    title: 'CreateHsmRequest',
    description: 'Contains the inputs for the <code>CreateHsm</code> operation.',
  },
)

export const ClientArnSchema = t.String({
  pattern: 'arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:client-[0-9a-f]{8}',
})

export const CreateLunaClientResponseSchema = t.Object(
  { ClientArn: t.Optional(t.Intersect([ClientArnSchema, t.Unknown()])) },
  { description: 'Contains the output of the <a>CreateLunaClient</a> action.' },
)

export const ClientLabelSchema = t.String({ pattern: '[a-zA-Z0-9_.-]{2,64}' })

export const CertificateSchema = t.String({
  pattern: '[\\w :+=./\\n-]*',
  minLength: 600,
  maxLength: 2400,
})

export const CreateLunaClientRequestSchema = t.Object(
  {
    Label: t.Optional(t.Intersect([ClientLabelSchema, t.Unknown()])),
    Certificate: t.Intersect([CertificateSchema, t.Unknown()]),
  },
  {
    title: 'CreateLunaClientRequest',
    description: 'Contains the inputs for the <a>CreateLunaClient</a> action.',
  },
)

export const DeleteHapgResponseSchema = t.Object(
  { Status: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Contains the output of the <a>DeleteHapg</a> action.' },
)

export const DeleteHapgRequestSchema = t.Object(
  { HapgArn: t.Intersect([HapgArnSchema, t.Unknown()]) },
  {
    title: 'DeleteHapgRequest',
    description: 'Contains the inputs for the <a>DeleteHapg</a> action.',
  },
)

export const DeleteHsmResponseSchema = t.Object(
  { Status: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Contains the output of the <a>DeleteHsm</a> operation.' },
)

export const DeleteHsmRequestSchema = t.Object(
  { HsmArn: t.Intersect([HsmArnSchema, t.Unknown()]) },
  {
    title: 'DeleteHsmRequest',
    description: 'Contains the inputs for the <a>DeleteHsm</a> operation.',
  },
)

export const DeleteLunaClientResponseSchema = t.Object({
  Status: t.Intersect([StringSchema, t.Unknown()]),
})

export const DeleteLunaClientRequestSchema = t.Object(
  { ClientArn: t.Intersect([ClientArnSchema, t.Unknown()]) },
  { title: 'DeleteLunaClientRequest' },
)

export const HsmListSchema = t.Array(HsmArnSchema, {
  description: 'Contains a list of ARNs that identify the HSMs.',
})

export const TimestampSchema = t.String({ pattern: '\\d*' })

export const PartitionSerialSchema = t.String({ pattern: '\\d{6,12}' })

export const PartitionSerialListSchema = t.Array(PartitionSerialSchema)

export const CloudHsmObjectStateSchema = t.UnionEnum(['READY', 'UPDATING', 'DEGRADED'], {
  default: undefined,
})

export const DescribeHapgResponseSchema = t.Object(
  {
    HapgArn: t.Optional(t.Intersect([HapgArnSchema, t.Unknown()])),
    HapgSerial: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmsLastActionFailed: t.Optional(t.Intersect([HsmListSchema, t.Unknown()])),
    HsmsPendingDeletion: t.Optional(t.Intersect([HsmListSchema, t.Unknown()])),
    HsmsPendingRegistration: t.Optional(t.Intersect([HsmListSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([LabelSchema, t.Unknown()])),
    LastModifiedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PartitionSerialList: t.Optional(t.Intersect([PartitionSerialListSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CloudHsmObjectStateSchema, t.Unknown()])),
  },
  { description: 'Contains the output of the <a>DescribeHapg</a> action.' },
)

export const DescribeHapgRequestSchema = t.Object(
  { HapgArn: t.Intersect([HapgArnSchema, t.Unknown()]) },
  {
    title: 'DescribeHapgRequest',
    description: 'Contains the inputs for the <a>DescribeHapg</a> action.',
  },
)

export const HsmStatusSchema = t.UnionEnum(
  ['PENDING', 'RUNNING', 'UPDATING', 'SUSPENDED', 'TERMINATING', 'TERMINATED', 'DEGRADED'],
  { default: undefined },
)

export const AZSchema = t.String({ pattern: '[a-zA-Z0-9\\-]*' })

export const EniIdSchema = t.String({ pattern: 'eni-[0-9a-f]{8}' })

export const VpcIdSchema = t.String({ pattern: 'vpc-[0-9a-f]{8}' })

export const HsmSerialNumberSchema = t.String({ pattern: '\\d{1,16}' })

export const PartitionArnSchema = t.String({
  pattern:
    'arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:hsm-[0-9a-f]{8}/partition-[0-9]{6,12}',
})

export const PartitionListSchema = t.Array(PartitionArnSchema)

export const DescribeHsmResponseSchema = t.Object(
  {
    HsmArn: t.Optional(t.Intersect([HsmArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([HsmStatusSchema, t.Unknown()])),
    StatusDetails: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([AZSchema, t.Unknown()])),
    EniId: t.Optional(t.Intersect([EniIdSchema, t.Unknown()])),
    EniIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    SubscriptionType: t.Optional(SubscriptionTypeSchema),
    SubscriptionStartDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubscriptionEndDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    SerialNumber: t.Optional(t.Intersect([HsmSerialNumberSchema, t.Unknown()])),
    VendorName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HsmType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SoftwareVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshPublicKey: t.Optional(t.Intersect([SshKeySchema, t.Unknown()])),
    SshKeyLastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ServerCertUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServerCertLastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Partitions: t.Optional(t.Intersect([PartitionListSchema, t.Unknown()])),
  },
  { description: 'Contains the output of the <a>DescribeHsm</a> operation.' },
)

export const DescribeHsmRequestSchema = t.Object(
  {
    HsmArn: t.Optional(t.Intersect([HsmArnSchema, t.Unknown()])),
    HsmSerialNumber: t.Optional(t.Intersect([HsmSerialNumberSchema, t.Unknown()])),
  },
  {
    title: 'DescribeHsmRequest',
    description: 'Contains the inputs for the <a>DescribeHsm</a> operation.',
  },
)

export const CertificateFingerprintSchema = t.String({
  pattern: '([0-9a-fA-F][0-9a-fA-F]:){15}[0-9a-fA-F][0-9a-fA-F]',
})

export const DescribeLunaClientResponseSchema = t.Object({
  ClientArn: t.Optional(t.Intersect([ClientArnSchema, t.Unknown()])),
  Certificate: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])),
  CertificateFingerprint: t.Optional(t.Intersect([CertificateFingerprintSchema, t.Unknown()])),
  LastModifiedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Label: t.Optional(t.Intersect([LabelSchema, t.Unknown()])),
})

export const DescribeLunaClientRequestSchema = t.Object(
  {
    ClientArn: t.Optional(t.Intersect([ClientArnSchema, t.Unknown()])),
    CertificateFingerprint: t.Optional(t.Intersect([CertificateFingerprintSchema, t.Unknown()])),
  },
  { title: 'DescribeLunaClientRequest' },
)

export const GetConfigResponseSchema = t.Object({
  ConfigType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ConfigFile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ConfigCred: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ClientVersionSchema = t.UnionEnum(['5.1', '5.3'], { default: undefined })

export const HapgListSchema = t.Array(HapgArnSchema)

export const GetConfigRequestSchema = t.Object(
  {
    ClientArn: t.Intersect([ClientArnSchema, t.Unknown()]),
    ClientVersion: t.Intersect([ClientVersionSchema, t.Unknown()]),
    HapgList: t.Intersect([HapgListSchema, t.Unknown()]),
  },
  { title: 'GetConfigRequest' },
)

export const AZListSchema = t.Array(AZSchema)

export const ListAvailableZonesResponseSchema = t.Object({
  AZList: t.Optional(t.Intersect([AZListSchema, t.Unknown()])),
})

export const ListAvailableZonesRequestSchema = t.Object(
  {},
  {
    title: 'ListAvailableZonesRequest',
    description: 'Contains the inputs for the <a>ListAvailableZones</a> action.',
  },
)

export const PaginationTokenSchema = t.String({ pattern: '[a-zA-Z0-9+/]*' })

export const ListHapgsResponseSchema = t.Object({
  HapgList: t.Intersect([HapgListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListHapgsRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])) },
  { title: 'ListHapgsRequest' },
)

export const ListHsmsResponseSchema = t.Object(
  {
    HsmList: t.Optional(t.Intersect([HsmListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: 'Contains the output of the <code>ListHsms</code> operation.' },
)

export const ListHsmsRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])) },
  { title: 'ListHsmsRequest' },
)

export const ClientListSchema = t.Array(ClientArnSchema)

export const ListLunaClientsResponseSchema = t.Object({
  ClientList: t.Intersect([ClientListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListLunaClientsRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])) },
  { title: 'ListLunaClientsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  TagList: t.Intersect([TagListSchema, t.Unknown()]),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ModifyHapgResponseSchema = t.Object({
  HapgArn: t.Optional(t.Intersect([HapgArnSchema, t.Unknown()])),
})

export const ModifyHapgRequestSchema = t.Object(
  {
    HapgArn: t.Intersect([HapgArnSchema, t.Unknown()]),
    Label: t.Optional(t.Intersect([LabelSchema, t.Unknown()])),
    PartitionSerialList: t.Optional(t.Intersect([PartitionSerialListSchema, t.Unknown()])),
  },
  { title: 'ModifyHapgRequest' },
)

export const ModifyHsmResponseSchema = t.Object(
  { HsmArn: t.Optional(t.Intersect([HsmArnSchema, t.Unknown()])) },
  { description: 'Contains the output of the <a>ModifyHsm</a> operation.' },
)

export const ModifyHsmRequestSchema = t.Object(
  {
    HsmArn: t.Intersect([HsmArnSchema, t.Unknown()]),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    EniIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    ExternalId: t.Optional(t.Intersect([ExternalIdSchema, t.Unknown()])),
    SyslogIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
  },
  {
    title: 'ModifyHsmRequest',
    description: 'Contains the inputs for the <a>ModifyHsm</a> operation.',
  },
)

export const ModifyLunaClientResponseSchema = t.Object({
  ClientArn: t.Optional(t.Intersect([ClientArnSchema, t.Unknown()])),
})

export const ModifyLunaClientRequestSchema = t.Object(
  {
    ClientArn: t.Intersect([ClientArnSchema, t.Unknown()]),
    Certificate: t.Intersect([CertificateSchema, t.Unknown()]),
  },
  { title: 'ModifyLunaClientRequest' },
)

export const RemoveTagsFromResourceResponseSchema = t.Object({
  Status: t.Intersect([StringSchema, t.Unknown()]),
})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const RemoveTagsFromResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
    TagKeyList: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'RemoveTagsFromResourceRequest' },
)
