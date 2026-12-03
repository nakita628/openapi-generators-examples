import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w :+=.\/\\-]*/)),
  v.metadata({ ref: 'String' }),
)

export type String = v.InferOutput<typeof StringSchema>

export const AddTagsToResourceResponseSchema = v.pipe(
  v.object({
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The status of the operation.')),
    ]),
  }),
  v.metadata({ ref: 'AddTagsToResourceResponse' }),
)

export type AddTagsToResourceResponse = v.InferOutput<typeof AddTagsToResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
    }),
    v.description(
      'A key-value pair that identifies or specifies metadata about an AWS CloudHSM resource.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'TagList' }))

export type TagList = v.InferOutput<typeof TagListSchema>

export const AddTagsToResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the AWS CloudHSM resource to tag.'),
      ),
    ]),
    TagList: v.intersect([TagListSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
  }),
  v.metadata({ ref: 'AddTagsToResourceRequest' }),
)

export type AddTagsToResourceRequest = v.InferOutput<typeof AddTagsToResourceRequestSchema>

export const CloudHsmServiceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CloudHsmServiceException' }),
)

export type CloudHsmServiceException = v.InferOutput<typeof CloudHsmServiceExceptionSchema>

export const CloudHsmInternalExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CloudHsmInternalException' }),
)

export type CloudHsmInternalException = v.InferOutput<typeof CloudHsmInternalExceptionSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const HapgArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hapg-[0-9a-f]{8}/)),
  v.metadata({ ref: 'HapgArn' }),
)

export type HapgArn = v.InferOutput<typeof HapgArnSchema>

export const CreateHapgResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HapgArn: v.intersect([
          HapgArnSchema,
          v.pipe(v.any(), v.description('The ARN of the high-availability partition group.')),
        ]),
      }),
    ),
    v.description('Contains the output of the <a>CreateHAPartitionGroup</a> action.'),
  ),
  v.metadata({ ref: 'CreateHapgResponse' }),
)

export type CreateHapgResponse = v.InferOutput<typeof CreateHapgResponseSchema>

export const LabelSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]{1,64}/)),
  v.metadata({ ref: 'Label' }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const CreateHapgRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Label: v.intersect([
        LabelSchema,
        v.pipe(v.any(), v.description('The label of the new high-availability partition group.')),
      ]),
    }),
    v.description('Contains the inputs for the <a>CreateHapgRequest</a> action.'),
  ),
  v.metadata({ ref: 'CreateHapgRequest' }),
)

export type CreateHapgRequest = v.InferOutput<typeof CreateHapgRequestSchema>

export const HsmArnSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hsm-[0-9a-f]{8}/)),
    v.description('An ARN that identifies an HSM.'),
  ),
  v.metadata({ ref: 'HsmArn' }),
)

export type HsmArn = v.InferOutput<typeof HsmArnSchema>

export const CreateHsmResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HsmArn: v.intersect([HsmArnSchema, v.pipe(v.any(), v.description('The ARN of the HSM.'))]),
      }),
    ),
    v.description('Contains the output of the <code>CreateHsm</code> operation.'),
  ),
  v.metadata({ ref: 'CreateHsmResponse' }),
)

export type CreateHsmResponse = v.InferOutput<typeof CreateHsmResponseSchema>

export const SubnetIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/subnet-[0-9a-f]{8}/)),
  v.metadata({ ref: 'SubnetId' }),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SshKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/= ._:\\@-]*/)),
  v.metadata({ ref: 'SshKey' }),
)

export type SshKey = v.InferOutput<typeof SshKeySchema>

export const IpAddressSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/)),
  v.metadata({ ref: 'IpAddress' }),
)

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const IamRoleArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws(-iso)?:iam::[0-9]{12}:role\/[a-zA-Z0-9_\+=,\.\-@]{1,64}/)),
  v.metadata({ ref: 'IamRoleArn' }),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const ExternalIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w :+=.\/-]*/)),
  v.metadata({ ref: 'ExternalId' }),
)

export type ExternalId = v.InferOutput<typeof ExternalIdSchema>

export const SubscriptionTypeSchema = v.pipe(
  v.pipe(
    v.literal('PRODUCTION'),
    v.description(
      '<p>Specifies the type of subscription for the HSM.</p> <ul> <li> <p> <b>PRODUCTION</b> - The HSM is being used in a production environment.</p> </li> <li> <p> <b>TRIAL</b> - The HSM is being used in a product trial.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'SubscriptionType' }),
)

export type SubscriptionType = v.InferOutput<typeof SubscriptionTypeSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1,64}/)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const CreateHsmRequestSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The external ID from <code>IamRoleArn</code>, if present.'),
          ),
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
  ),
  v.metadata({ ref: 'CreateHsmRequest' }),
)

export type CreateHsmRequest = v.InferOutput<typeof CreateHsmRequestSchema>

export const ClientArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:client-[0-9a-f]{8}/),
  ),
  v.metadata({ ref: 'ClientArn' }),
)

export type ClientArn = v.InferOutput<typeof ClientArnSchema>

export const CreateLunaClientResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClientArn: v.intersect([
          ClientArnSchema,
          v.pipe(v.any(), v.description('The ARN of the client.')),
        ]),
      }),
    ),
    v.description('Contains the output of the <a>CreateLunaClient</a> action.'),
  ),
  v.metadata({ ref: 'CreateLunaClientResponse' }),
)

export type CreateLunaClientResponse = v.InferOutput<typeof CreateLunaClientResponseSchema>

export const ClientLabelSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]{2,64}/)),
  v.metadata({ ref: 'ClientLabel' }),
)

export type ClientLabel = v.InferOutput<typeof ClientLabelSchema>

export const CertificateSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w :+=.\/\n-]*/), v.minCodePoints(600), v.maxCodePoints(2400)),
  v.metadata({ ref: 'Certificate' }),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const CreateLunaClientRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Label: v.optional(
        v.intersect([
          ClientLabelSchema,
          v.pipe(v.any(), v.description('The label for the client.')),
        ]),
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
  ),
  v.metadata({ ref: 'CreateLunaClientRequest' }),
)

export type CreateLunaClientRequest = v.InferOutput<typeof CreateLunaClientRequestSchema>

export const DeleteHapgResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the action.')),
      ]),
    }),
    v.description('Contains the output of the <a>DeleteHapg</a> action.'),
  ),
  v.metadata({ ref: 'DeleteHapgResponse' }),
)

export type DeleteHapgResponse = v.InferOutput<typeof DeleteHapgResponseSchema>

export const DeleteHapgRequestSchema = v.pipe(
  v.pipe(
    v.object({
      HapgArn: v.intersect([
        HapgArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the high-availability partition group to delete.'),
        ),
      ]),
    }),
    v.description('Contains the inputs for the <a>DeleteHapg</a> action.'),
  ),
  v.metadata({ ref: 'DeleteHapgRequest' }),
)

export type DeleteHapgRequest = v.InferOutput<typeof DeleteHapgRequestSchema>

export const DeleteHsmResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the operation.')),
      ]),
    }),
    v.description('Contains the output of the <a>DeleteHsm</a> operation.'),
  ),
  v.metadata({ ref: 'DeleteHsmResponse' }),
)

export type DeleteHsmResponse = v.InferOutput<typeof DeleteHsmResponseSchema>

export const DeleteHsmRequestSchema = v.pipe(
  v.pipe(
    v.object({
      HsmArn: v.intersect([
        HsmArnSchema,
        v.pipe(v.any(), v.description('The ARN of the HSM to delete.')),
      ]),
    }),
    v.description('Contains the inputs for the <a>DeleteHsm</a> operation.'),
  ),
  v.metadata({ ref: 'DeleteHsmRequest' }),
)

export type DeleteHsmRequest = v.InferOutput<typeof DeleteHsmRequestSchema>

export const DeleteLunaClientResponseSchema = v.pipe(
  v.object({
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The status of the action.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteLunaClientResponse' }),
)

export type DeleteLunaClientResponse = v.InferOutput<typeof DeleteLunaClientResponseSchema>

export const DeleteLunaClientRequestSchema = v.pipe(
  v.object({
    ClientArn: v.intersect([
      ClientArnSchema,
      v.pipe(v.any(), v.description('The ARN of the client to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteLunaClientRequest' }),
)

export type DeleteLunaClientRequest = v.InferOutput<typeof DeleteLunaClientRequestSchema>

export const HsmListSchema = v.pipe(
  v.pipe(v.array(HsmArnSchema), v.description('Contains a list of ARNs that identify the HSMs.')),
  v.metadata({ ref: 'HsmList' }),
)

export type HsmList = v.InferOutput<typeof HsmListSchema>

export const TimestampSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d*/)),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const PartitionSerialSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{6,12}/)),
  v.metadata({ ref: 'PartitionSerial' }),
)

export type PartitionSerial = v.InferOutput<typeof PartitionSerialSchema>

export const PartitionSerialListSchema = v.pipe(
  v.array(PartitionSerialSchema),
  v.metadata({ ref: 'PartitionSerialList' }),
)

export type PartitionSerialList = v.InferOutput<typeof PartitionSerialListSchema>

export const CloudHsmObjectStateSchema = v.pipe(
  v.picklist(['READY', 'UPDATING', 'DEGRADED']),
  v.metadata({ ref: 'CloudHsmObjectState' }),
)

export type CloudHsmObjectState = v.InferOutput<typeof CloudHsmObjectStateSchema>

export const DescribeHapgResponseSchema = v.pipe(
  v.pipe(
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
        HsmsPendingRegistration: v.intersect([
          HsmListSchema,
          v.pipe(v.any(), v.description('<p/>')),
        ]),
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
  ),
  v.metadata({ ref: 'DescribeHapgResponse' }),
)

export type DescribeHapgResponse = v.InferOutput<typeof DescribeHapgResponseSchema>

export const DescribeHapgRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeHapgRequest' }),
)

export type DescribeHapgRequest = v.InferOutput<typeof DescribeHapgRequestSchema>

export const HsmStatusSchema = v.pipe(
  v.picklist([
    'PENDING',
    'RUNNING',
    'UPDATING',
    'SUSPENDED',
    'TERMINATING',
    'TERMINATED',
    'DEGRADED',
  ]),
  v.metadata({ ref: 'HsmStatus' }),
)

export type HsmStatus = v.InferOutput<typeof HsmStatusSchema>

export const AZSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-]*/)),
  v.metadata({ ref: 'AZ' }),
)

export type AZ = v.InferOutput<typeof AZSchema>

export const EniIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/eni-[0-9a-f]{8}/)),
  v.metadata({ ref: 'EniId' }),
)

export type EniId = v.InferOutput<typeof EniIdSchema>

export const VpcIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/vpc-[0-9a-f]{8}/)),
  v.metadata({ ref: 'VpcId' }),
)

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const HsmSerialNumberSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{1,16}/)),
  v.metadata({ ref: 'HsmSerialNumber' }),
)

export type HsmSerialNumber = v.InferOutput<typeof HsmSerialNumberSchema>

export const PartitionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hsm-[0-9a-f]{8}\/partition-[0-9]{6,12}/,
    ),
  ),
  v.metadata({ ref: 'PartitionArn' }),
)

export type PartitionArn = v.InferOutput<typeof PartitionArnSchema>

export const PartitionListSchema = v.pipe(
  v.array(PartitionArnSchema),
  v.metadata({ ref: 'PartitionList' }),
)

export type PartitionList = v.InferOutput<typeof PartitionListSchema>

export const DescribeHsmResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeHsmResponse' }),
)

export type DescribeHsmResponse = v.InferOutput<typeof DescribeHsmResponseSchema>

export const DescribeHsmRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeHsmRequest' }),
)

export type DescribeHsmRequest = v.InferOutput<typeof DescribeHsmRequestSchema>

export const CertificateFingerprintSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([0-9a-fA-F][0-9a-fA-F]:){15}[0-9a-fA-F][0-9a-fA-F]/)),
  v.metadata({ ref: 'CertificateFingerprint' }),
)

export type CertificateFingerprint = v.InferOutput<typeof CertificateFingerprintSchema>

export const DescribeLunaClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClientArn: v.intersect([
        ClientArnSchema,
        v.pipe(v.any(), v.description('The ARN of the client.')),
      ]),
      Certificate: v.intersect([
        CertificateSchema,
        v.pipe(
          v.any(),
          v.description('The certificate installed on the HSMs used by this client.'),
        ),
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
  ),
  v.metadata({ ref: 'DescribeLunaClientResponse' }),
)

export type DescribeLunaClientResponse = v.InferOutput<typeof DescribeLunaClientResponseSchema>

export const DescribeLunaClientRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeLunaClientRequest' }),
)

export type DescribeLunaClientRequest = v.InferOutput<typeof DescribeLunaClientRequestSchema>

export const GetConfigResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetConfigResponse' }),
)

export type GetConfigResponse = v.InferOutput<typeof GetConfigResponseSchema>

export const ClientVersionSchema = v.pipe(
  v.picklist(['5.1', '5.3']),
  v.metadata({ ref: 'ClientVersion' }),
)

export type ClientVersion = v.InferOutput<typeof ClientVersionSchema>

export const HapgListSchema = v.pipe(v.array(HapgArnSchema), v.metadata({ ref: 'HapgList' }))

export type HapgList = v.InferOutput<typeof HapgListSchema>

export const GetConfigRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetConfigRequest' }),
)

export type GetConfigRequest = v.InferOutput<typeof GetConfigRequestSchema>

export const AZListSchema = v.pipe(v.array(AZSchema), v.metadata({ ref: 'AZList' }))

export type AZList = v.InferOutput<typeof AZListSchema>

export const ListAvailableZonesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AZList: v.intersect([
        AZListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of Availability Zones that have available AWS CloudHSM capacity.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAvailableZonesResponse' }),
)

export type ListAvailableZonesResponse = v.InferOutput<typeof ListAvailableZonesResponseSchema>

export const ListAvailableZonesRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Contains the inputs for the <a>ListAvailableZones</a> action.'),
  ),
  v.metadata({ ref: 'ListAvailableZonesRequest' }),
)

export type ListAvailableZonesRequest = v.InferOutput<typeof ListAvailableZonesRequestSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/]*/)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListHapgsResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListHapgsResponse' }),
)

export type ListHapgsResponse = v.InferOutput<typeof ListHapgsResponseSchema>

export const ListHapgsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListHapgsRequest' }),
)

export type ListHapgsRequest = v.InferOutput<typeof ListHapgsRequestSchema>

export const ListHsmsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListHsmsResponse' }),
)

export type ListHsmsResponse = v.InferOutput<typeof ListHsmsResponseSchema>

export const ListHsmsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListHsmsRequest' }),
)

export type ListHsmsRequest = v.InferOutput<typeof ListHsmsRequestSchema>

export const ClientListSchema = v.pipe(v.array(ClientArnSchema), v.metadata({ ref: 'ClientList' }))

export type ClientList = v.InferOutput<typeof ClientListSchema>

export const ListLunaClientsResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListLunaClientsResponse' }),
)

export type ListLunaClientsResponse = v.InferOutput<typeof ListLunaClientsResponseSchema>

export const ListLunaClientsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListLunaClientsRequest' }),
)

export type ListLunaClientsRequest = v.InferOutput<typeof ListLunaClientsRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.object({
    TagList: v.intersect([TagListSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
  }),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the AWS CloudHSM resource.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ModifyHapgResponseSchema = v.pipe(
  v.partial(
    v.object({
      HapgArn: v.intersect([
        HapgArnSchema,
        v.pipe(v.any(), v.description('The ARN of the high-availability partition group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ModifyHapgResponse' }),
)

export type ModifyHapgResponse = v.InferOutput<typeof ModifyHapgResponseSchema>

export const ModifyHapgRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ModifyHapgRequest' }),
)

export type ModifyHapgRequest = v.InferOutput<typeof ModifyHapgRequestSchema>

export const ModifyHsmResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HsmArn: v.intersect([HsmArnSchema, v.pipe(v.any(), v.description('The ARN of the HSM.'))]),
      }),
    ),
    v.description('Contains the output of the <a>ModifyHsm</a> operation.'),
  ),
  v.metadata({ ref: 'ModifyHsmResponse' }),
)

export type ModifyHsmResponse = v.InferOutput<typeof ModifyHsmResponseSchema>

export const ModifyHsmRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ModifyHsmRequest' }),
)

export type ModifyHsmRequest = v.InferOutput<typeof ModifyHsmRequestSchema>

export const ModifyLunaClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClientArn: v.intersect([
        ClientArnSchema,
        v.pipe(v.any(), v.description('The ARN of the client.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ModifyLunaClientResponse' }),
)

export type ModifyLunaClientResponse = v.InferOutput<typeof ModifyLunaClientResponseSchema>

export const ModifyLunaClientRequestSchema = v.pipe(
  v.object({
    ClientArn: v.intersect([
      ClientArnSchema,
      v.pipe(v.any(), v.description('The ARN of the client.')),
    ]),
    Certificate: v.intersect([
      CertificateSchema,
      v.pipe(v.any(), v.description('The new certificate for the client.')),
    ]),
  }),
  v.metadata({ ref: 'ModifyLunaClientRequest' }),
)

export type ModifyLunaClientRequest = v.InferOutput<typeof ModifyLunaClientRequestSchema>

export const RemoveTagsFromResourceResponseSchema = v.pipe(
  v.object({
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The status of the operation.')),
    ]),
  }),
  v.metadata({ ref: 'RemoveTagsFromResourceResponse' }),
)

export type RemoveTagsFromResourceResponse = v.InferOutput<
  typeof RemoveTagsFromResourceResponseSchema
>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeyList' }))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const RemoveTagsFromResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the AWS CloudHSM resource.'),
      ),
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
  }),
  v.metadata({ ref: 'RemoveTagsFromResourceRequest' }),
)

export type RemoveTagsFromResourceRequest = v.InferOutput<
  typeof RemoveTagsFromResourceRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
