import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.regex(/[\w :+=.\/\\-]*/))

export type String = v.InferOutput<typeof StringSchema>

export const AddTagsToResourceResponseSchema = v.object({
  Status: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The status of the operation.')),
  ]),
})

export type AddTagsToResourceResponse = v.InferOutput<typeof AddTagsToResourceResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
    Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
  }),
  v.description(
    'A key-value pair that identifies or specifies metadata about an AWS CloudHSM resource.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const AddTagsToResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the AWS CloudHSM resource to tag.'),
    ),
  ]),
  TagList: v.intersect([TagListSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
})

export type AddTagsToResourceRequest = v.InferOutput<typeof AddTagsToResourceRequestSchema>

export const CloudHsmServiceExceptionSchema = v.any()

export type CloudHsmServiceException = v.InferOutput<typeof CloudHsmServiceExceptionSchema>

export const CloudHsmInternalExceptionSchema = v.any()

export type CloudHsmInternalException = v.InferOutput<typeof CloudHsmInternalExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const HapgArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hapg-[0-9a-f]{8}/),
)

export type HapgArn = v.InferOutput<typeof HapgArnSchema>

export const CreateHapgResponseSchema = v.pipe(
  v.partial(
    v.object({
      HapgArn: v.intersect([
        HapgArnSchema,
        v.pipe(v.any(), v.description('The ARN of the high-availability partition group.')),
      ]),
    }),
  ),
  v.description('Contains the output of the <a>CreateHAPartitionGroup</a> action.'),
)

export type CreateHapgResponse = v.InferOutput<typeof CreateHapgResponseSchema>

export const LabelSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]{1,64}/))

export type Label = v.InferOutput<typeof LabelSchema>

export const CreateHapgRequestSchema = v.pipe(
  v.object({
    Label: v.intersect([
      LabelSchema,
      v.pipe(v.any(), v.description('The label of the new high-availability partition group.')),
    ]),
  }),
  v.description('Contains the inputs for the <a>CreateHapgRequest</a> action.'),
)

export type CreateHapgRequest = v.InferOutput<typeof CreateHapgRequestSchema>

export const HsmArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hsm-[0-9a-f]{8}/)),
  v.description('An ARN that identifies an HSM.'),
)

export type HsmArn = v.InferOutput<typeof HsmArnSchema>

export const CreateHsmResponseSchema = v.pipe(
  v.partial(
    v.object({
      HsmArn: v.intersect([HsmArnSchema, v.pipe(v.any(), v.description('The ARN of the HSM.'))]),
    }),
  ),
  v.description('Contains the output of the <code>CreateHsm</code> operation.'),
)

export type CreateHsmResponse = v.InferOutput<typeof CreateHsmResponseSchema>

export const SubnetIdSchema = v.pipe(v.string(), v.regex(/subnet-[0-9a-f]{8}/))

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SshKeySchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/= ._:\\@-]*/))

export type SshKey = v.InferOutput<typeof SshKeySchema>

export const IpAddressSchema = v.pipe(v.string(), v.regex(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/))

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-iso)?:iam::[0-9]{12}:role\/[a-zA-Z0-9_\+=,\.\-@]{1,64}/),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const ExternalIdSchema = v.pipe(v.string(), v.regex(/[\w :+=.\/-]*/))

export type ExternalId = v.InferOutput<typeof ExternalIdSchema>

export const SubscriptionTypeSchema = v.pipe(
  v.literal('PRODUCTION'),
  v.description(
    '<p>Specifies the type of subscription for the HSM.</p> <ul> <li> <p> <b>PRODUCTION</b> - The HSM is being used in a production environment.</p> </li> <li> <p> <b>TRIAL</b> - The HSM is being used in a product trial.</p> </li> </ul>',
  ),
)

export type SubscriptionType = v.InferOutput<typeof SubscriptionTypeSchema>

export const ClientTokenSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1,64}/))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const CreateHsmRequestSchema = v.pipe(
  v.object({
    SubnetId: v.intersect([
      SubnetIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the subnet in your VPC in which to place the HSM.'),
      ),
    ]),
    SshKey: v.intersect([
      SshKeySchema,
      v.pipe(v.any(), v.description('The SSH public key to install on the HSM.')),
    ]),
    EniIp: v.optional(
      v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The IP address to assign to the HSM's ENI.</p> <p>If an IP address is not specified, an IP address will be randomly chosen from the CIDR range of the subnet.</p>",
          ),
        ),
      ]),
    ),
    IamRoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of an IAM role to enable the AWS CloudHSM service to allocate an ENI on your behalf.',
        ),
      ),
    ]),
    ExternalId: v.optional(
      v.intersect([
        ExternalIdSchema,
        v.pipe(v.any(), v.description('The external ID from <code>IamRoleArn</code>, if present.')),
      ]),
    ),
    SubscriptionType: SubscriptionTypeSchema,
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-defined token to ensure idempotence. Subsequent calls to this operation with the same token will be ignored.',
          ),
        ),
      ]),
    ),
    SyslogIp: v.optional(
      v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address for the syslog monitoring server. The AWS CloudHSM service only supports one syslog monitoring server.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the inputs for the <code>CreateHsm</code> operation.'),
)

export type CreateHsmRequest = v.InferOutput<typeof CreateHsmRequestSchema>

export const ClientArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:client-[0-9a-f]{8}/),
)

export type ClientArn = v.InferOutput<typeof ClientArnSchema>

export const CreateLunaClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClientArn: v.intersect([
        ClientArnSchema,
        v.pipe(v.any(), v.description('The ARN of the client.')),
      ]),
    }),
  ),
  v.description('Contains the output of the <a>CreateLunaClient</a> action.'),
)

export type CreateLunaClientResponse = v.InferOutput<typeof CreateLunaClientResponseSchema>

export const ClientLabelSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]{2,64}/))

export type ClientLabel = v.InferOutput<typeof ClientLabelSchema>

export const CertificateSchema = v.pipe(
  v.string(),
  v.regex(/[\w :+=.\/\n-]*/),
  v.minCodePoints(600),
  v.maxCodePoints(2400),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const CreateLunaClientRequestSchema = v.pipe(
  v.object({
    Label: v.optional(
      v.intersect([ClientLabelSchema, v.pipe(v.any(), v.description('The label for the client.'))]),
    ),
    Certificate: v.intersect([
      CertificateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The contents of a Base64-Encoded X.509 v3 certificate to be installed on the HSMs used by this client.',
        ),
      ),
    ]),
  }),
  v.description('Contains the inputs for the <a>CreateLunaClient</a> action.'),
)

export type CreateLunaClientRequest = v.InferOutput<typeof CreateLunaClientRequestSchema>

export const DeleteHapgResponseSchema = v.pipe(
  v.object({
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The status of the action.')),
    ]),
  }),
  v.description('Contains the output of the <a>DeleteHapg</a> action.'),
)

export type DeleteHapgResponse = v.InferOutput<typeof DeleteHapgResponseSchema>

export const DeleteHapgRequestSchema = v.pipe(
  v.object({
    HapgArn: v.intersect([
      HapgArnSchema,
      v.pipe(v.any(), v.description('The ARN of the high-availability partition group to delete.')),
    ]),
  }),
  v.description('Contains the inputs for the <a>DeleteHapg</a> action.'),
)

export type DeleteHapgRequest = v.InferOutput<typeof DeleteHapgRequestSchema>

export const DeleteHsmResponseSchema = v.pipe(
  v.object({
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The status of the operation.')),
    ]),
  }),
  v.description('Contains the output of the <a>DeleteHsm</a> operation.'),
)

export type DeleteHsmResponse = v.InferOutput<typeof DeleteHsmResponseSchema>

export const DeleteHsmRequestSchema = v.pipe(
  v.object({
    HsmArn: v.intersect([
      HsmArnSchema,
      v.pipe(v.any(), v.description('The ARN of the HSM to delete.')),
    ]),
  }),
  v.description('Contains the inputs for the <a>DeleteHsm</a> operation.'),
)

export type DeleteHsmRequest = v.InferOutput<typeof DeleteHsmRequestSchema>

export const DeleteLunaClientResponseSchema = v.object({
  Status: v.intersect([StringSchema, v.pipe(v.any(), v.description('The status of the action.'))]),
})

export type DeleteLunaClientResponse = v.InferOutput<typeof DeleteLunaClientResponseSchema>

export const DeleteLunaClientRequestSchema = v.object({
  ClientArn: v.intersect([
    ClientArnSchema,
    v.pipe(v.any(), v.description('The ARN of the client to delete.')),
  ]),
})

export type DeleteLunaClientRequest = v.InferOutput<typeof DeleteLunaClientRequestSchema>

export const HsmListSchema = v.pipe(
  v.array(HsmArnSchema),
  v.description('Contains a list of ARNs that identify the HSMs.'),
)

export type HsmList = v.InferOutput<typeof HsmListSchema>

export const TimestampSchema = v.pipe(v.string(), v.regex(/\d*/))

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const PartitionSerialSchema = v.pipe(v.string(), v.regex(/\d{6,12}/))

export type PartitionSerial = v.InferOutput<typeof PartitionSerialSchema>

export const PartitionSerialListSchema = v.array(PartitionSerialSchema)

export type PartitionSerialList = v.InferOutput<typeof PartitionSerialListSchema>

export const CloudHsmObjectStateSchema = v.picklist(['READY', 'UPDATING', 'DEGRADED'])

export type CloudHsmObjectState = v.InferOutput<typeof CloudHsmObjectStateSchema>

export const DescribeHapgResponseSchema = v.pipe(
  v.partial(
    v.object({
      HapgArn: v.intersect([
        HapgArnSchema,
        v.pipe(v.any(), v.description('The ARN of the high-availability partition group.')),
      ]),
      HapgSerial: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The serial number of the high-availability partition group.'),
        ),
      ]),
      HsmsLastActionFailed: v.intersect([HsmListSchema, v.pipe(v.any(), v.description('<p/>'))]),
      HsmsPendingDeletion: v.intersect([HsmListSchema, v.pipe(v.any(), v.description('<p/>'))]),
      HsmsPendingRegistration: v.intersect([HsmListSchema, v.pipe(v.any(), v.description('<p/>'))]),
      Label: v.intersect([
        LabelSchema,
        v.pipe(v.any(), v.description('The label for the high-availability partition group.')),
      ]),
      LastModifiedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time the high-availability partition group was last modified.',
          ),
        ),
      ]),
      PartitionSerialList: v.intersect([
        PartitionSerialListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of partition serial numbers that belong to the high-availability partition group.',
          ),
        ),
      ]),
      State: v.intersect([
        CloudHsmObjectStateSchema,
        v.pipe(v.any(), v.description('The state of the high-availability partition group.')),
      ]),
    }),
  ),
  v.description('Contains the output of the <a>DescribeHapg</a> action.'),
)

export type DescribeHapgResponse = v.InferOutput<typeof DescribeHapgResponseSchema>

export const DescribeHapgRequestSchema = v.pipe(
  v.object({
    HapgArn: v.intersect([
      HapgArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the high-availability partition group to describe.'),
      ),
    ]),
  }),
  v.description('Contains the inputs for the <a>DescribeHapg</a> action.'),
)

export type DescribeHapgRequest = v.InferOutput<typeof DescribeHapgRequestSchema>

export const HsmStatusSchema = v.picklist([
  'PENDING',
  'RUNNING',
  'UPDATING',
  'SUSPENDED',
  'TERMINATING',
  'TERMINATED',
  'DEGRADED',
])

export type HsmStatus = v.InferOutput<typeof HsmStatusSchema>

export const AZSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-]*/))

export type AZ = v.InferOutput<typeof AZSchema>

export const EniIdSchema = v.pipe(v.string(), v.regex(/eni-[0-9a-f]{8}/))

export type EniId = v.InferOutput<typeof EniIdSchema>

export const VpcIdSchema = v.pipe(v.string(), v.regex(/vpc-[0-9a-f]{8}/))

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const HsmSerialNumberSchema = v.pipe(v.string(), v.regex(/\d{1,16}/))

export type HsmSerialNumber = v.InferOutput<typeof HsmSerialNumberSchema>

export const PartitionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hsm-[0-9a-f]{8}\/partition-[0-9]{6,12}/,
  ),
)

export type PartitionArn = v.InferOutput<typeof PartitionArnSchema>

export const PartitionListSchema = v.array(PartitionArnSchema)

export type PartitionList = v.InferOutput<typeof PartitionListSchema>

export const DescribeHsmResponseSchema = v.pipe(
  v.partial(
    v.object({
      HsmArn: v.intersect([HsmArnSchema, v.pipe(v.any(), v.description('The ARN of the HSM.'))]),
      Status: v.intersect([
        HsmStatusSchema,
        v.pipe(v.any(), v.description('The status of the HSM.')),
      ]),
      StatusDetails: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Contains additional information about the status of the HSM.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        AZSchema,
        v.pipe(v.any(), v.description('The Availability Zone that the HSM is in.')),
      ]),
      EniId: v.intersect([
        EniIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the elastic network interface (ENI) attached to the HSM.',
          ),
        ),
      ]),
      EniIp: v.intersect([
        IpAddressSchema,
        v.pipe(v.any(), v.description("The IP address assigned to the HSM's ENI.")),
      ]),
      SubscriptionType: SubscriptionTypeSchema,
      SubscriptionStartDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The subscription start date.')),
      ]),
      SubscriptionEndDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The subscription end date.')),
      ]),
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(v.any(), v.description('The identifier of the VPC that the HSM is in.')),
      ]),
      SubnetId: v.intersect([
        SubnetIdSchema,
        v.pipe(v.any(), v.description('The identifier of the subnet that the HSM is in.')),
      ]),
      IamRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(v.any(), v.description('The ARN of the IAM role assigned to the HSM.')),
      ]),
      SerialNumber: v.intersect([
        HsmSerialNumberSchema,
        v.pipe(v.any(), v.description('The serial number of the HSM.')),
      ]),
      VendorName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the HSM vendor.')),
      ]),
      HsmType: v.intersect([StringSchema, v.pipe(v.any(), v.description('The HSM model type.'))]),
      SoftwareVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The HSM software version.')),
      ]),
      SshPublicKey: v.intersect([
        SshKeySchema,
        v.pipe(v.any(), v.description('The public SSH key.')),
      ]),
      SshKeyLastUpdated: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the SSH key was last updated.')),
      ]),
      ServerCertUri: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URI of the certificate server.')),
      ]),
      ServerCertLastUpdated: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the server certificate was last updated.'),
        ),
      ]),
      Partitions: v.intersect([
        PartitionListSchema,
        v.pipe(v.any(), v.description('The list of partitions on the HSM.')),
      ]),
    }),
  ),
  v.description('Contains the output of the <a>DescribeHsm</a> operation.'),
)

export type DescribeHsmResponse = v.InferOutput<typeof DescribeHsmResponseSchema>

export const DescribeHsmRequestSchema = v.pipe(
  v.partial(
    v.object({
      HsmArn: v.intersect([
        HsmArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the HSM. Either the <code>HsmArn</code> or the <code>SerialNumber</code> parameter must be specified.',
          ),
        ),
      ]),
      HsmSerialNumber: v.intersect([
        HsmSerialNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The serial number of the HSM. Either the <code>HsmArn</code> or the <code>HsmSerialNumber</code> parameter must be specified.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the inputs for the <a>DescribeHsm</a> operation.'),
)

export type DescribeHsmRequest = v.InferOutput<typeof DescribeHsmRequestSchema>

export const CertificateFingerprintSchema = v.pipe(
  v.string(),
  v.regex(/([0-9a-fA-F][0-9a-fA-F]:){15}[0-9a-fA-F][0-9a-fA-F]/),
)

export type CertificateFingerprint = v.InferOutput<typeof CertificateFingerprintSchema>

export const DescribeLunaClientResponseSchema = v.partial(
  v.object({
    ClientArn: v.intersect([
      ClientArnSchema,
      v.pipe(v.any(), v.description('The ARN of the client.')),
    ]),
    Certificate: v.intersect([
      CertificateSchema,
      v.pipe(v.any(), v.description('The certificate installed on the HSMs used by this client.')),
    ]),
    CertificateFingerprint: v.intersect([
      CertificateFingerprintSchema,
      v.pipe(v.any(), v.description('The certificate fingerprint.')),
    ]),
    LastModifiedTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date and time the client was last modified.')),
    ]),
    Label: v.intersect([LabelSchema, v.pipe(v.any(), v.description('The label of the client.'))]),
  }),
)

export type DescribeLunaClientResponse = v.InferOutput<typeof DescribeLunaClientResponseSchema>

export const DescribeLunaClientRequestSchema = v.partial(
  v.object({
    ClientArn: v.intersect([
      ClientArnSchema,
      v.pipe(v.any(), v.description('The ARN of the client.')),
    ]),
    CertificateFingerprint: v.intersect([
      CertificateFingerprintSchema,
      v.pipe(v.any(), v.description('The certificate fingerprint.')),
    ]),
  }),
)

export type DescribeLunaClientRequest = v.InferOutput<typeof DescribeLunaClientRequestSchema>

export const GetConfigResponseSchema = v.partial(
  v.object({
    ConfigType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The type of credentials.')),
    ]),
    ConfigFile: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The chrystoki.conf configuration file.')),
    ]),
    ConfigCred: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The certificate file containing the server.pem files of the HSMs.'),
      ),
    ]),
  }),
)

export type GetConfigResponse = v.InferOutput<typeof GetConfigResponseSchema>

export const ClientVersionSchema = v.picklist(['5.1', '5.3'])

export type ClientVersion = v.InferOutput<typeof ClientVersionSchema>

export const HapgListSchema = v.array(HapgArnSchema)

export type HapgList = v.InferOutput<typeof HapgListSchema>

export const GetConfigRequestSchema = v.object({
  ClientArn: v.intersect([
    ClientArnSchema,
    v.pipe(v.any(), v.description('The ARN of the client.')),
  ]),
  ClientVersion: v.intersect([
    ClientVersionSchema,
    v.pipe(v.any(), v.description('The client version.')),
  ]),
  HapgList: v.intersect([
    HapgListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of ARNs that identify the high-availability partition groups that are associated with the client.',
      ),
    ),
  ]),
})

export type GetConfigRequest = v.InferOutput<typeof GetConfigRequestSchema>

export const AZListSchema = v.array(AZSchema)

export type AZList = v.InferOutput<typeof AZListSchema>

export const ListAvailableZonesResponseSchema = v.partial(
  v.object({
    AZList: v.intersect([
      AZListSchema,
      v.pipe(
        v.any(),
        v.description('The list of Availability Zones that have available AWS CloudHSM capacity.'),
      ),
    ]),
  }),
)

export type ListAvailableZonesResponse = v.InferOutput<typeof ListAvailableZonesResponseSchema>

export const ListAvailableZonesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the inputs for the <a>ListAvailableZones</a> action.'),
)

export type ListAvailableZonesRequest = v.InferOutput<typeof ListAvailableZonesRequestSchema>

export const PaginationTokenSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/]*/))

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListHapgsResponseSchema = v.object({
  HapgList: v.intersect([
    HapgListSchema,
    v.pipe(v.any(), v.description('The list of high-availability partition groups.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If not null, more results are available. Pass this value to <code>ListHapgs</code> to retrieve the next set of items.',
        ),
      ),
    ]),
  ),
})

export type ListHapgsResponse = v.InferOutput<typeof ListHapgsResponseSchema>

export const ListHapgsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>NextToken</code> value from a previous call to <code>ListHapgs</code>. Pass null if this is the first call.',
        ),
      ),
    ]),
  }),
)

export type ListHapgsRequest = v.InferOutput<typeof ListHapgsRequestSchema>

export const ListHsmsResponseSchema = v.pipe(
  v.partial(
    v.object({
      HsmList: v.intersect([
        HsmListSchema,
        v.pipe(v.any(), v.description('The list of ARNs that identify the HSMs.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If not null, more results are available. Pass this value to <code>ListHsms</code> to retrieve the next set of items.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the output of the <code>ListHsms</code> operation.'),
)

export type ListHsmsResponse = v.InferOutput<typeof ListHsmsResponseSchema>

export const ListHsmsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>NextToken</code> value from a previous call to <code>ListHsms</code>. Pass null if this is the first call.',
        ),
      ),
    ]),
  }),
)

export type ListHsmsRequest = v.InferOutput<typeof ListHsmsRequestSchema>

export const ClientListSchema = v.array(ClientArnSchema)

export type ClientList = v.InferOutput<typeof ClientListSchema>

export const ListLunaClientsResponseSchema = v.object({
  ClientList: v.intersect([
    ClientListSchema,
    v.pipe(v.any(), v.description('The list of clients.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If not null, more results are available. Pass this to <code>ListLunaClients</code> to retrieve the next set of items.',
        ),
      ),
    ]),
  ),
})

export type ListLunaClientsResponse = v.InferOutput<typeof ListLunaClientsResponseSchema>

export const ListLunaClientsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>NextToken</code> value from a previous call to <code>ListLunaClients</code>. Pass null if this is the first call.',
        ),
      ),
    ]),
  }),
)

export type ListLunaClientsRequest = v.InferOutput<typeof ListLunaClientsRequestSchema>

export const ListTagsForResourceResponseSchema = v.object({
  TagList: v.intersect([TagListSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
})

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the AWS CloudHSM resource.')),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ModifyHapgResponseSchema = v.partial(
  v.object({
    HapgArn: v.intersect([
      HapgArnSchema,
      v.pipe(v.any(), v.description('The ARN of the high-availability partition group.')),
    ]),
  }),
)

export type ModifyHapgResponse = v.InferOutput<typeof ModifyHapgResponseSchema>

export const ModifyHapgRequestSchema = v.object({
  HapgArn: v.intersect([
    HapgArnSchema,
    v.pipe(v.any(), v.description('The ARN of the high-availability partition group to modify.')),
  ]),
  Label: v.optional(
    v.intersect([
      LabelSchema,
      v.pipe(v.any(), v.description('The new label for the high-availability partition group.')),
    ]),
  ),
  PartitionSerialList: v.optional(
    v.intersect([
      PartitionSerialListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of partition serial numbers to make members of the high-availability partition group.',
        ),
      ),
    ]),
  ),
})

export type ModifyHapgRequest = v.InferOutput<typeof ModifyHapgRequestSchema>

export const ModifyHsmResponseSchema = v.pipe(
  v.partial(
    v.object({
      HsmArn: v.intersect([HsmArnSchema, v.pipe(v.any(), v.description('The ARN of the HSM.'))]),
    }),
  ),
  v.description('Contains the output of the <a>ModifyHsm</a> operation.'),
)

export type ModifyHsmResponse = v.InferOutput<typeof ModifyHsmResponseSchema>

export const ModifyHsmRequestSchema = v.pipe(
  v.object({
    HsmArn: v.intersect([
      HsmArnSchema,
      v.pipe(v.any(), v.description('The ARN of the HSM to modify.')),
    ]),
    SubnetId: v.optional(
      v.intersect([
        SubnetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new identifier of the subnet that the HSM is in. The new subnet must be in the same Availability Zone as the current subnet.',
          ),
        ),
      ]),
    ),
    EniIp: v.optional(
      v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new IP address for the elastic network interface (ENI) attached to the HSM.</p> <p>If the HSM is moved to a different subnet, and an IP address is not specified, an IP address will be randomly chosen from the CIDR range of the new subnet.</p>',
          ),
        ),
      ]),
    ),
    IamRoleArn: v.optional(
      v.intersect([IamRoleArnSchema, v.pipe(v.any(), v.description('The new IAM role ARN.'))]),
    ),
    ExternalId: v.optional(
      v.intersect([ExternalIdSchema, v.pipe(v.any(), v.description('The new external ID.'))]),
    ),
    SyslogIp: v.optional(
      v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new IP address for the syslog monitoring server. The AWS CloudHSM service only supports one syslog monitoring server.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the inputs for the <a>ModifyHsm</a> operation.'),
)

export type ModifyHsmRequest = v.InferOutput<typeof ModifyHsmRequestSchema>

export const ModifyLunaClientResponseSchema = v.partial(
  v.object({
    ClientArn: v.intersect([
      ClientArnSchema,
      v.pipe(v.any(), v.description('The ARN of the client.')),
    ]),
  }),
)

export type ModifyLunaClientResponse = v.InferOutput<typeof ModifyLunaClientResponseSchema>

export const ModifyLunaClientRequestSchema = v.object({
  ClientArn: v.intersect([
    ClientArnSchema,
    v.pipe(v.any(), v.description('The ARN of the client.')),
  ]),
  Certificate: v.intersect([
    CertificateSchema,
    v.pipe(v.any(), v.description('The new certificate for the client.')),
  ]),
})

export type ModifyLunaClientRequest = v.InferOutput<typeof ModifyLunaClientRequestSchema>

export const RemoveTagsFromResourceResponseSchema = v.object({
  Status: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The status of the operation.')),
  ]),
})

export type RemoveTagsFromResourceResponse = v.InferOutput<
  typeof RemoveTagsFromResourceResponseSchema
>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const RemoveTagsFromResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the AWS CloudHSM resource.')),
  ]),
  TagKeyList: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The tag key or keys to remove.</p> <p>Specify only the tag key to remove (not the value). To overwrite the value for an existing tag, use <a>AddTagsToResource</a>.</p>',
      ),
    ),
  ]),
})

export type RemoveTagsFromResourceRequest = v.InferOutput<
  typeof RemoveTagsFromResourceRequestSchema
>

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

export const postXAmzTargetCloudHsmFrontendServiceAddTagsToResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.AddTagsToResource'),
  }),
  json: AddTagsToResourceRequestSchema,
  response: AddTagsToResourceResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceCreateHapgHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.CreateHapg'),
  }),
  json: CreateHapgRequestSchema,
  response: CreateHapgResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceCreateHsmHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.CreateHsm'),
  }),
  json: CreateHsmRequestSchema,
  response: CreateHsmResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceCreateLunaClientHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.CreateLunaClient'),
  }),
  json: CreateLunaClientRequestSchema,
  response: CreateLunaClientResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceDeleteHapgHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.DeleteHapg'),
  }),
  json: DeleteHapgRequestSchema,
  response: DeleteHapgResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceDeleteHsmHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.DeleteHsm'),
  }),
  json: DeleteHsmRequestSchema,
  response: DeleteHsmResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceDeleteLunaClientHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.DeleteLunaClient'),
  }),
  json: DeleteLunaClientRequestSchema,
  response: DeleteLunaClientResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceDescribeHapgHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.DescribeHapg'),
  }),
  json: DescribeHapgRequestSchema,
  response: DescribeHapgResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceDescribeHsmHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.DescribeHsm'),
  }),
  json: DescribeHsmRequestSchema,
  response: DescribeHsmResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceDescribeLunaClientHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.DescribeLunaClient'),
  }),
  json: DescribeLunaClientRequestSchema,
  response: DescribeLunaClientResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceGetConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.GetConfig'),
  }),
  json: GetConfigRequestSchema,
  response: GetConfigResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceListAvailableZonesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.ListAvailableZones'),
  }),
  json: ListAvailableZonesRequestSchema,
  response: ListAvailableZonesResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceListHapgsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.ListHapgs'),
  }),
  json: ListHapgsRequestSchema,
  response: ListHapgsResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceListHsmsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.ListHsms'),
  }),
  json: ListHsmsRequestSchema,
  response: ListHsmsResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceListLunaClientsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.ListLunaClients'),
  }),
  json: ListLunaClientsRequestSchema,
  response: ListLunaClientsResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceModifyHapgHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.ModifyHapg'),
  }),
  json: ModifyHapgRequestSchema,
  response: ModifyHapgResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceModifyHsmHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.ModifyHsm'),
  }),
  json: ModifyHsmRequestSchema,
  response: ModifyHsmResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceModifyLunaClientHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.ModifyLunaClient'),
  }),
  json: ModifyLunaClientRequestSchema,
  response: ModifyLunaClientResponseSchema,
})

export const postXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CloudHsmFrontendService.RemoveTagsFromResource'),
  }),
  json: RemoveTagsFromResourceRequestSchema,
  response: RemoveTagsFromResourceResponseSchema,
})
