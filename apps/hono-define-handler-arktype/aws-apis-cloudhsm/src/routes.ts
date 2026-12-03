import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string').and(/[\w :+=.\/\\-]*/)

export type String = typeof StringSchema.infer

export const AddTagsToResourceResponseSchema = type({
  Status: type(StringSchema).and(type('unknown').describe('The status of the operation.')),
})

export type AddTagsToResourceResponse = typeof AddTagsToResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe(
  'A key-value pair that identifies or specifies metadata about an AWS CloudHSM resource.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const AddTagsToResourceRequestSchema = type({
  ResourceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the AWS CloudHSM resource to tag.'),
  ),
  TagList: type(TagListSchema).and(type('unknown').describe('One or more tags.')),
})

export type AddTagsToResourceRequest = typeof AddTagsToResourceRequestSchema.infer

export const CloudHsmServiceExceptionSchema = type('unknown')

export type CloudHsmServiceException = typeof CloudHsmServiceExceptionSchema.infer

export const CloudHsmInternalExceptionSchema = type('unknown')

export type CloudHsmInternalException = typeof CloudHsmInternalExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const HapgArnSchema = type('string').and(
  /arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hapg-[0-9a-f]{8}/,
)

export type HapgArn = typeof HapgArnSchema.infer

export const CreateHapgResponseSchema = type({
  'HapgArn?': type(HapgArnSchema).and(
    type('unknown').describe('The ARN of the high-availability partition group.'),
  ),
}).describe('Contains the output of the <a>CreateHAPartitionGroup</a> action.')

export type CreateHapgResponse = typeof CreateHapgResponseSchema.infer

export const LabelSchema = type('string').and(/[a-zA-Z0-9_.-]{1,64}/)

export type Label = typeof LabelSchema.infer

export const CreateHapgRequestSchema = type({
  Label: type(LabelSchema).and(
    type('unknown').describe('The label of the new high-availability partition group.'),
  ),
}).describe('Contains the inputs for the <a>CreateHapgRequest</a> action.')

export type CreateHapgRequest = typeof CreateHapgRequestSchema.infer

export const HsmArnSchema = type('string')
  .and(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hsm-[0-9a-f]{8}/)
  .describe('An ARN that identifies an HSM.')

export type HsmArn = typeof HsmArnSchema.infer

export const CreateHsmResponseSchema = type({
  'HsmArn?': type(HsmArnSchema).and(type('unknown').describe('The ARN of the HSM.')),
}).describe('Contains the output of the <code>CreateHsm</code> operation.')

export type CreateHsmResponse = typeof CreateHsmResponseSchema.infer

export const SubnetIdSchema = type('string').and(/subnet-[0-9a-f]{8}/)

export type SubnetId = typeof SubnetIdSchema.infer

export const SshKeySchema = type('string').and(/[a-zA-Z0-9+\/= ._:\\@-]*/)

export type SshKey = typeof SshKeySchema.infer

export const IpAddressSchema = type('string').and(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/)

export type IpAddress = typeof IpAddressSchema.infer

export const IamRoleArnSchema = type('string').and(
  /arn:aws(-iso)?:iam::[0-9]{12}:role\/[a-zA-Z0-9_\+=,\.\-@]{1,64}/,
)

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const ExternalIdSchema = type('string').and(/[\w :+=.\/-]*/)

export type ExternalId = typeof ExternalIdSchema.infer

export const SubscriptionTypeSchema = type("'PRODUCTION'").describe(
  '<p>Specifies the type of subscription for the HSM.</p> <ul> <li> <p> <b>PRODUCTION</b> - The HSM is being used in a production environment.</p> </li> <li> <p> <b>TRIAL</b> - The HSM is being used in a product trial.</p> </li> </ul>',
)

export type SubscriptionType = typeof SubscriptionTypeSchema.infer

export const ClientTokenSchema = type('string').and(/[a-zA-Z0-9]{1,64}/)

export type ClientToken = typeof ClientTokenSchema.infer

export const CreateHsmRequestSchema = type({
  SubnetId: type(SubnetIdSchema).and(
    type('unknown').describe('The identifier of the subnet in your VPC in which to place the HSM.'),
  ),
  SshKey: type(SshKeySchema).and(
    type('unknown').describe('The SSH public key to install on the HSM.'),
  ),
  'EniIp?': type(IpAddressSchema).and(
    type('unknown').describe(
      "<p>The IP address to assign to the HSM's ENI.</p> <p>If an IP address is not specified, an IP address will be randomly chosen from the CIDR range of the subnet.</p>",
    ),
  ),
  IamRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The ARN of an IAM role to enable the AWS CloudHSM service to allocate an ENI on your behalf.',
    ),
  ),
  'ExternalId?': type(ExternalIdSchema).and(
    type('unknown').describe('The external ID from <code>IamRoleArn</code>, if present.'),
  ),
  SubscriptionType: SubscriptionTypeSchema,
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A user-defined token to ensure idempotence. Subsequent calls to this operation with the same token will be ignored.',
    ),
  ),
  'SyslogIp?': type(IpAddressSchema).and(
    type('unknown').describe(
      'The IP address for the syslog monitoring server. The AWS CloudHSM service only supports one syslog monitoring server.',
    ),
  ),
}).describe('Contains the inputs for the <code>CreateHsm</code> operation.')

export type CreateHsmRequest = typeof CreateHsmRequestSchema.infer

export const ClientArnSchema = type('string').and(
  /arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:client-[0-9a-f]{8}/,
)

export type ClientArn = typeof ClientArnSchema.infer

export const CreateLunaClientResponseSchema = type({
  'ClientArn?': type(ClientArnSchema).and(type('unknown').describe('The ARN of the client.')),
}).describe('Contains the output of the <a>CreateLunaClient</a> action.')

export type CreateLunaClientResponse = typeof CreateLunaClientResponseSchema.infer

export const ClientLabelSchema = type('string').and(/[a-zA-Z0-9_.-]{2,64}/)

export type ClientLabel = typeof ClientLabelSchema.infer

export const CertificateSchema = type('string')
  .and(/[\w :+=.\/\n-]*/)
  .narrow((data, ctx) => [...data].length >= 600 || ctx.mustBe('at least 600 characters'))
  .narrow((data, ctx) => [...data].length <= 2400 || ctx.mustBe('at most 2400 characters'))

export type Certificate = typeof CertificateSchema.infer

export const CreateLunaClientRequestSchema = type({
  'Label?': type(ClientLabelSchema).and(type('unknown').describe('The label for the client.')),
  Certificate: type(CertificateSchema).and(
    type('unknown').describe(
      'The contents of a Base64-Encoded X.509 v3 certificate to be installed on the HSMs used by this client.',
    ),
  ),
}).describe('Contains the inputs for the <a>CreateLunaClient</a> action.')

export type CreateLunaClientRequest = typeof CreateLunaClientRequestSchema.infer

export const DeleteHapgResponseSchema = type({
  Status: type(StringSchema).and(type('unknown').describe('The status of the action.')),
}).describe('Contains the output of the <a>DeleteHapg</a> action.')

export type DeleteHapgResponse = typeof DeleteHapgResponseSchema.infer

export const DeleteHapgRequestSchema = type({
  HapgArn: type(HapgArnSchema).and(
    type('unknown').describe('The ARN of the high-availability partition group to delete.'),
  ),
}).describe('Contains the inputs for the <a>DeleteHapg</a> action.')

export type DeleteHapgRequest = typeof DeleteHapgRequestSchema.infer

export const DeleteHsmResponseSchema = type({
  Status: type(StringSchema).and(type('unknown').describe('The status of the operation.')),
}).describe('Contains the output of the <a>DeleteHsm</a> operation.')

export type DeleteHsmResponse = typeof DeleteHsmResponseSchema.infer

export const DeleteHsmRequestSchema = type({
  HsmArn: type(HsmArnSchema).and(type('unknown').describe('The ARN of the HSM to delete.')),
}).describe('Contains the inputs for the <a>DeleteHsm</a> operation.')

export type DeleteHsmRequest = typeof DeleteHsmRequestSchema.infer

export const DeleteLunaClientResponseSchema = type({
  Status: type(StringSchema).and(type('unknown').describe('The status of the action.')),
})

export type DeleteLunaClientResponse = typeof DeleteLunaClientResponseSchema.infer

export const DeleteLunaClientRequestSchema = type({
  ClientArn: type(ClientArnSchema).and(
    type('unknown').describe('The ARN of the client to delete.'),
  ),
})

export type DeleteLunaClientRequest = typeof DeleteLunaClientRequestSchema.infer

export const HsmListSchema = type(HsmArnSchema)
  .array()
  .describe('Contains a list of ARNs that identify the HSMs.')

export type HsmList = typeof HsmListSchema.infer

export const TimestampSchema = type('string').and(/\d*/)

export type Timestamp = typeof TimestampSchema.infer

export const PartitionSerialSchema = type('string').and(/\d{6,12}/)

export type PartitionSerial = typeof PartitionSerialSchema.infer

export const PartitionSerialListSchema = type(PartitionSerialSchema).array()

export type PartitionSerialList = typeof PartitionSerialListSchema.infer

export const CloudHsmObjectStateSchema = type("'READY' | 'UPDATING' | 'DEGRADED'")

export type CloudHsmObjectState = typeof CloudHsmObjectStateSchema.infer

export const DescribeHapgResponseSchema = type({
  'HapgArn?': type(HapgArnSchema).and(
    type('unknown').describe('The ARN of the high-availability partition group.'),
  ),
  'HapgSerial?': type(StringSchema).and(
    type('unknown').describe('The serial number of the high-availability partition group.'),
  ),
  'HsmsLastActionFailed?': type(HsmListSchema).and(type('unknown').describe('<p/>')),
  'HsmsPendingDeletion?': type(HsmListSchema).and(type('unknown').describe('<p/>')),
  'HsmsPendingRegistration?': type(HsmListSchema).and(type('unknown').describe('<p/>')),
  'Label?': type(LabelSchema).and(
    type('unknown').describe('The label for the high-availability partition group.'),
  ),
  'LastModifiedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time the high-availability partition group was last modified.',
    ),
  ),
  'PartitionSerialList?': type(PartitionSerialListSchema).and(
    type('unknown').describe(
      'The list of partition serial numbers that belong to the high-availability partition group.',
    ),
  ),
  'State?': type(CloudHsmObjectStateSchema).and(
    type('unknown').describe('The state of the high-availability partition group.'),
  ),
}).describe('Contains the output of the <a>DescribeHapg</a> action.')

export type DescribeHapgResponse = typeof DescribeHapgResponseSchema.infer

export const DescribeHapgRequestSchema = type({
  HapgArn: type(HapgArnSchema).and(
    type('unknown').describe('The ARN of the high-availability partition group to describe.'),
  ),
}).describe('Contains the inputs for the <a>DescribeHapg</a> action.')

export type DescribeHapgRequest = typeof DescribeHapgRequestSchema.infer

export const HsmStatusSchema = type(
  "'PENDING' | 'RUNNING' | 'UPDATING' | 'SUSPENDED' | 'TERMINATING' | 'TERMINATED' | 'DEGRADED'",
)

export type HsmStatus = typeof HsmStatusSchema.infer

export const AZSchema = type('string').and(/[a-zA-Z0-9\-]*/)

export type AZ = typeof AZSchema.infer

export const EniIdSchema = type('string').and(/eni-[0-9a-f]{8}/)

export type EniId = typeof EniIdSchema.infer

export const VpcIdSchema = type('string').and(/vpc-[0-9a-f]{8}/)

export type VpcId = typeof VpcIdSchema.infer

export const HsmSerialNumberSchema = type('string').and(/\d{1,16}/)

export type HsmSerialNumber = typeof HsmSerialNumberSchema.infer

export const PartitionArnSchema = type('string').and(
  /arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hsm-[0-9a-f]{8}\/partition-[0-9]{6,12}/,
)

export type PartitionArn = typeof PartitionArnSchema.infer

export const PartitionListSchema = type(PartitionArnSchema).array()

export type PartitionList = typeof PartitionListSchema.infer

export const DescribeHsmResponseSchema = type({
  'HsmArn?': type(HsmArnSchema).and(type('unknown').describe('The ARN of the HSM.')),
  'Status?': type(HsmStatusSchema).and(type('unknown').describe('The status of the HSM.')),
  'StatusDetails?': type(StringSchema).and(
    type('unknown').describe('Contains additional information about the status of the HSM.'),
  ),
  'AvailabilityZone?': type(AZSchema).and(
    type('unknown').describe('The Availability Zone that the HSM is in.'),
  ),
  'EniId?': type(EniIdSchema).and(
    type('unknown').describe(
      'The identifier of the elastic network interface (ENI) attached to the HSM.',
    ),
  ),
  'EniIp?': type(IpAddressSchema).and(
    type('unknown').describe("The IP address assigned to the HSM's ENI."),
  ),
  'SubscriptionType?': SubscriptionTypeSchema,
  'SubscriptionStartDate?': type(TimestampSchema).and(
    type('unknown').describe('The subscription start date.'),
  ),
  'SubscriptionEndDate?': type(TimestampSchema).and(
    type('unknown').describe('The subscription end date.'),
  ),
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe('The identifier of the VPC that the HSM is in.'),
  ),
  'SubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe('The identifier of the subnet that the HSM is in.'),
  ),
  'IamRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe('The ARN of the IAM role assigned to the HSM.'),
  ),
  'SerialNumber?': type(HsmSerialNumberSchema).and(
    type('unknown').describe('The serial number of the HSM.'),
  ),
  'VendorName?': type(StringSchema).and(type('unknown').describe('The name of the HSM vendor.')),
  'HsmType?': type(StringSchema).and(type('unknown').describe('The HSM model type.')),
  'SoftwareVersion?': type(StringSchema).and(type('unknown').describe('The HSM software version.')),
  'SshPublicKey?': type(SshKeySchema).and(type('unknown').describe('The public SSH key.')),
  'SshKeyLastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the SSH key was last updated.'),
  ),
  'ServerCertUri?': type(StringSchema).and(
    type('unknown').describe('The URI of the certificate server.'),
  ),
  'ServerCertLastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the server certificate was last updated.'),
  ),
  'Partitions?': type(PartitionListSchema).and(
    type('unknown').describe('The list of partitions on the HSM.'),
  ),
}).describe('Contains the output of the <a>DescribeHsm</a> operation.')

export type DescribeHsmResponse = typeof DescribeHsmResponseSchema.infer

export const DescribeHsmRequestSchema = type({
  'HsmArn?': type(HsmArnSchema).and(
    type('unknown').describe(
      'The ARN of the HSM. Either the <code>HsmArn</code> or the <code>SerialNumber</code> parameter must be specified.',
    ),
  ),
  'HsmSerialNumber?': type(HsmSerialNumberSchema).and(
    type('unknown').describe(
      'The serial number of the HSM. Either the <code>HsmArn</code> or the <code>HsmSerialNumber</code> parameter must be specified.',
    ),
  ),
}).describe('Contains the inputs for the <a>DescribeHsm</a> operation.')

export type DescribeHsmRequest = typeof DescribeHsmRequestSchema.infer

export const CertificateFingerprintSchema = type('string').and(
  /([0-9a-fA-F][0-9a-fA-F]:){15}[0-9a-fA-F][0-9a-fA-F]/,
)

export type CertificateFingerprint = typeof CertificateFingerprintSchema.infer

export const DescribeLunaClientResponseSchema = type({
  'ClientArn?': type(ClientArnSchema).and(type('unknown').describe('The ARN of the client.')),
  'Certificate?': type(CertificateSchema).and(
    type('unknown').describe('The certificate installed on the HSMs used by this client.'),
  ),
  'CertificateFingerprint?': type(CertificateFingerprintSchema).and(
    type('unknown').describe('The certificate fingerprint.'),
  ),
  'LastModifiedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the client was last modified.'),
  ),
  'Label?': type(LabelSchema).and(type('unknown').describe('The label of the client.')),
})

export type DescribeLunaClientResponse = typeof DescribeLunaClientResponseSchema.infer

export const DescribeLunaClientRequestSchema = type({
  'ClientArn?': type(ClientArnSchema).and(type('unknown').describe('The ARN of the client.')),
  'CertificateFingerprint?': type(CertificateFingerprintSchema).and(
    type('unknown').describe('The certificate fingerprint.'),
  ),
})

export type DescribeLunaClientRequest = typeof DescribeLunaClientRequestSchema.infer

export const GetConfigResponseSchema = type({
  'ConfigType?': type(StringSchema).and(type('unknown').describe('The type of credentials.')),
  'ConfigFile?': type(StringSchema).and(
    type('unknown').describe('The chrystoki.conf configuration file.'),
  ),
  'ConfigCred?': type(StringSchema).and(
    type('unknown').describe('The certificate file containing the server.pem files of the HSMs.'),
  ),
})

export type GetConfigResponse = typeof GetConfigResponseSchema.infer

export const ClientVersionSchema = type("'5.1' | '5.3'")

export type ClientVersion = typeof ClientVersionSchema.infer

export const HapgListSchema = type(HapgArnSchema).array()

export type HapgList = typeof HapgListSchema.infer

export const GetConfigRequestSchema = type({
  ClientArn: type(ClientArnSchema).and(type('unknown').describe('The ARN of the client.')),
  ClientVersion: type(ClientVersionSchema).and(type('unknown').describe('The client version.')),
  HapgList: type(HapgListSchema).and(
    type('unknown').describe(
      'A list of ARNs that identify the high-availability partition groups that are associated with the client.',
    ),
  ),
})

export type GetConfigRequest = typeof GetConfigRequestSchema.infer

export const AZListSchema = type(AZSchema).array()

export type AZList = typeof AZListSchema.infer

export const ListAvailableZonesResponseSchema = type({
  'AZList?': type(AZListSchema).and(
    type('unknown').describe(
      'The list of Availability Zones that have available AWS CloudHSM capacity.',
    ),
  ),
})

export type ListAvailableZonesResponse = typeof ListAvailableZonesResponseSchema.infer

export const ListAvailableZonesRequestSchema = type({}).describe(
  'Contains the inputs for the <a>ListAvailableZones</a> action.',
)

export type ListAvailableZonesRequest = typeof ListAvailableZonesRequestSchema.infer

export const PaginationTokenSchema = type('string').and(/[a-zA-Z0-9+\/]*/)

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListHapgsResponseSchema = type({
  HapgList: type(HapgListSchema).and(
    type('unknown').describe('The list of high-availability partition groups.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If not null, more results are available. Pass this value to <code>ListHapgs</code> to retrieve the next set of items.',
    ),
  ),
})

export type ListHapgsResponse = typeof ListHapgsResponseSchema.infer

export const ListHapgsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The <code>NextToken</code> value from a previous call to <code>ListHapgs</code>. Pass null if this is the first call.',
    ),
  ),
})

export type ListHapgsRequest = typeof ListHapgsRequestSchema.infer

export const ListHsmsResponseSchema = type({
  'HsmList?': type(HsmListSchema).and(
    type('unknown').describe('The list of ARNs that identify the HSMs.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If not null, more results are available. Pass this value to <code>ListHsms</code> to retrieve the next set of items.',
    ),
  ),
}).describe('Contains the output of the <code>ListHsms</code> operation.')

export type ListHsmsResponse = typeof ListHsmsResponseSchema.infer

export const ListHsmsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The <code>NextToken</code> value from a previous call to <code>ListHsms</code>. Pass null if this is the first call.',
    ),
  ),
})

export type ListHsmsRequest = typeof ListHsmsRequestSchema.infer

export const ClientListSchema = type(ClientArnSchema).array()

export type ClientList = typeof ClientListSchema.infer

export const ListLunaClientsResponseSchema = type({
  ClientList: type(ClientListSchema).and(type('unknown').describe('The list of clients.')),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If not null, more results are available. Pass this to <code>ListLunaClients</code> to retrieve the next set of items.',
    ),
  ),
})

export type ListLunaClientsResponse = typeof ListLunaClientsResponseSchema.infer

export const ListLunaClientsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The <code>NextToken</code> value from a previous call to <code>ListLunaClients</code>. Pass null if this is the first call.',
    ),
  ),
})

export type ListLunaClientsRequest = typeof ListLunaClientsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  TagList: type(TagListSchema).and(type('unknown').describe('One or more tags.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the AWS CloudHSM resource.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ModifyHapgResponseSchema = type({
  'HapgArn?': type(HapgArnSchema).and(
    type('unknown').describe('The ARN of the high-availability partition group.'),
  ),
})

export type ModifyHapgResponse = typeof ModifyHapgResponseSchema.infer

export const ModifyHapgRequestSchema = type({
  HapgArn: type(HapgArnSchema).and(
    type('unknown').describe('The ARN of the high-availability partition group to modify.'),
  ),
  'Label?': type(LabelSchema).and(
    type('unknown').describe('The new label for the high-availability partition group.'),
  ),
  'PartitionSerialList?': type(PartitionSerialListSchema).and(
    type('unknown').describe(
      'The list of partition serial numbers to make members of the high-availability partition group.',
    ),
  ),
})

export type ModifyHapgRequest = typeof ModifyHapgRequestSchema.infer

export const ModifyHsmResponseSchema = type({
  'HsmArn?': type(HsmArnSchema).and(type('unknown').describe('The ARN of the HSM.')),
}).describe('Contains the output of the <a>ModifyHsm</a> operation.')

export type ModifyHsmResponse = typeof ModifyHsmResponseSchema.infer

export const ModifyHsmRequestSchema = type({
  HsmArn: type(HsmArnSchema).and(type('unknown').describe('The ARN of the HSM to modify.')),
  'SubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe(
      'The new identifier of the subnet that the HSM is in. The new subnet must be in the same Availability Zone as the current subnet.',
    ),
  ),
  'EniIp?': type(IpAddressSchema).and(
    type('unknown').describe(
      '<p>The new IP address for the elastic network interface (ENI) attached to the HSM.</p> <p>If the HSM is moved to a different subnet, and an IP address is not specified, an IP address will be randomly chosen from the CIDR range of the new subnet.</p>',
    ),
  ),
  'IamRoleArn?': type(IamRoleArnSchema).and(type('unknown').describe('The new IAM role ARN.')),
  'ExternalId?': type(ExternalIdSchema).and(type('unknown').describe('The new external ID.')),
  'SyslogIp?': type(IpAddressSchema).and(
    type('unknown').describe(
      'The new IP address for the syslog monitoring server. The AWS CloudHSM service only supports one syslog monitoring server.',
    ),
  ),
}).describe('Contains the inputs for the <a>ModifyHsm</a> operation.')

export type ModifyHsmRequest = typeof ModifyHsmRequestSchema.infer

export const ModifyLunaClientResponseSchema = type({
  'ClientArn?': type(ClientArnSchema).and(type('unknown').describe('The ARN of the client.')),
})

export type ModifyLunaClientResponse = typeof ModifyLunaClientResponseSchema.infer

export const ModifyLunaClientRequestSchema = type({
  ClientArn: type(ClientArnSchema).and(type('unknown').describe('The ARN of the client.')),
  Certificate: type(CertificateSchema).and(
    type('unknown').describe('The new certificate for the client.'),
  ),
})

export type ModifyLunaClientRequest = typeof ModifyLunaClientRequestSchema.infer

export const RemoveTagsFromResourceResponseSchema = type({
  Status: type(StringSchema).and(type('unknown').describe('The status of the operation.')),
})

export type RemoveTagsFromResourceResponse = typeof RemoveTagsFromResourceResponseSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const RemoveTagsFromResourceRequestSchema = type({
  ResourceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the AWS CloudHSM resource.'),
  ),
  TagKeyList: type(TagKeyListSchema).and(
    type('unknown').describe(
      '<p>The tag key or keys to remove.</p> <p>Specify only the tag key to remove (not the value). To overwrite the value for an existing tag, use <a>AddTagsToResource</a>.</p>',
    ),
  ),
})

export type RemoveTagsFromResourceRequest = typeof RemoveTagsFromResourceRequestSchema.infer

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

export const postXAmzTargetCloudHsmFrontendServiceAddTagsToResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.AddTagsToResource'",
    })['~standard'],
  },
  json: { '~standard': AddTagsToResourceRequestSchema['~standard'] },
  response: { '~standard': AddTagsToResourceResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceCreateHapgHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.CreateHapg'",
    })['~standard'],
  },
  json: { '~standard': CreateHapgRequestSchema['~standard'] },
  response: { '~standard': CreateHapgResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceCreateHsmHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.CreateHsm'",
    })['~standard'],
  },
  json: { '~standard': CreateHsmRequestSchema['~standard'] },
  response: { '~standard': CreateHsmResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceCreateLunaClientHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.CreateLunaClient'",
    })['~standard'],
  },
  json: { '~standard': CreateLunaClientRequestSchema['~standard'] },
  response: { '~standard': CreateLunaClientResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceDeleteHapgHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.DeleteHapg'",
    })['~standard'],
  },
  json: { '~standard': DeleteHapgRequestSchema['~standard'] },
  response: { '~standard': DeleteHapgResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceDeleteHsmHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.DeleteHsm'",
    })['~standard'],
  },
  json: { '~standard': DeleteHsmRequestSchema['~standard'] },
  response: { '~standard': DeleteHsmResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceDeleteLunaClientHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.DeleteLunaClient'",
    })['~standard'],
  },
  json: { '~standard': DeleteLunaClientRequestSchema['~standard'] },
  response: { '~standard': DeleteLunaClientResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceDescribeHapgHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.DescribeHapg'",
    })['~standard'],
  },
  json: { '~standard': DescribeHapgRequestSchema['~standard'] },
  response: { '~standard': DescribeHapgResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceDescribeHsmHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.DescribeHsm'",
    })['~standard'],
  },
  json: { '~standard': DescribeHsmRequestSchema['~standard'] },
  response: { '~standard': DescribeHsmResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceDescribeLunaClientHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.DescribeLunaClient'",
    })['~standard'],
  },
  json: { '~standard': DescribeLunaClientRequestSchema['~standard'] },
  response: { '~standard': DescribeLunaClientResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceGetConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.GetConfig'",
    })['~standard'],
  },
  json: { '~standard': GetConfigRequestSchema['~standard'] },
  response: { '~standard': GetConfigResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceListAvailableZonesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.ListAvailableZones'",
    })['~standard'],
  },
  json: { '~standard': ListAvailableZonesRequestSchema['~standard'] },
  response: { '~standard': ListAvailableZonesResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceListHapgsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.ListHapgs'",
    })['~standard'],
  },
  json: { '~standard': ListHapgsRequestSchema['~standard'] },
  response: { '~standard': ListHapgsResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceListHsmsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.ListHsms'",
    })['~standard'],
  },
  json: { '~standard': ListHsmsRequestSchema['~standard'] },
  response: { '~standard': ListHsmsResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceListLunaClientsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.ListLunaClients'",
    })['~standard'],
  },
  json: { '~standard': ListLunaClientsRequestSchema['~standard'] },
  response: { '~standard': ListLunaClientsResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceModifyHapgHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.ModifyHapg'",
    })['~standard'],
  },
  json: { '~standard': ModifyHapgRequestSchema['~standard'] },
  response: { '~standard': ModifyHapgResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceModifyHsmHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.ModifyHsm'",
    })['~standard'],
  },
  json: { '~standard': ModifyHsmRequestSchema['~standard'] },
  response: { '~standard': ModifyHsmResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceModifyLunaClientHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.ModifyLunaClient'",
    })['~standard'],
  },
  json: { '~standard': ModifyLunaClientRequestSchema['~standard'] },
  response: { '~standard': ModifyLunaClientResponseSchema['~standard'] },
})

export const postXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CloudHsmFrontendService.RemoveTagsFromResource'",
    })['~standard'],
  },
  json: { '~standard': RemoveTagsFromResourceRequestSchema['~standard'] },
  response: { '~standard': RemoveTagsFromResourceResponseSchema['~standard'] },
})
