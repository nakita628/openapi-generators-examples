import { t } from 'elysia'

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const CancelPolicyGenerationResponseSchema = t.Object({})

export const AccessPreviewIdSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export const CreateAccessPreviewResponseSchema = t.Object({
  id: t.Intersect([AccessPreviewIdSchema, t.Unknown()]),
})

export const EbsUserIdSchema = t.String()

export const EbsUserIdListSchema = t.Array(EbsUserIdSchema)

export const EbsGroupSchema = t.String()

export const EbsGroupListSchema = t.Array(EbsGroupSchema)

export const EbsSnapshotDataEncryptionKeyIdSchema = t.String()

export const EbsSnapshotConfigurationSchema = t.Object(
  {
    userIds: t.Optional(t.Intersect([EbsUserIdListSchema, t.Unknown()])),
    groups: t.Optional(t.Intersect([EbsGroupListSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([EbsSnapshotDataEncryptionKeyIdSchema, t.Unknown()])),
  },
  {
    description:
      'The proposed access control configuration for an Amazon EBS volume snapshot. You can propose a configuration for a new Amazon EBS volume snapshot or an Amazon EBS volume snapshot that you own by specifying the user IDs, groups, and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifySnapshotAttribute.html">ModifySnapshotAttribute</a>.',
  },
)

export const EcrRepositoryPolicySchema = t.String()

export const EcrRepositoryConfigurationSchema = t.Object(
  { repositoryPolicy: t.Optional(t.Intersect([EcrRepositoryPolicySchema, t.Unknown()])) },
  {
    description:
      '<p>The proposed access control configuration for an Amazon ECR repository. You can propose a configuration for a new Amazon ECR repository or an existing Amazon ECR repository that you own by specifying the Amazon ECR policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_Repository.html">Repository</a>.</p> <ul> <li> <p>If the configuration is for an existing Amazon ECR repository and you do not specify the Amazon ECR policy, then the access preview uses the existing Amazon ECR policy for the repository.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon ECR repository without a policy.</p> </li> <li> <p>To propose deletion of an existing Amazon ECR repository policy, you can specify an empty string for the Amazon ECR policy.</p> </li> </ul>',
  },
)

export const IamTrustPolicySchema = t.String()

export const IamRoleConfigurationSchema = t.Object(
  { trustPolicy: t.Optional(t.Intersect([IamTrustPolicySchema, t.Unknown()])) },
  {
    description:
      'The proposed access control configuration for an IAM role. You can propose a configuration for a new IAM role or an existing IAM role that you own by specifying the trust policy. If the configuration is for a new IAM role, you must specify the trust policy. If the configuration is for an existing IAM role that you own and you do not propose the trust policy, the access preview uses the existing trust policy for the role. The proposed trust policy cannot be an empty string. For more information about role trust policy limits, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a>.',
  },
)

export const EfsFileSystemPolicySchema = t.String()

export const EfsFileSystemConfigurationSchema = t.Object(
  { fileSystemPolicy: t.Optional(t.Intersect([EfsFileSystemPolicySchema, t.Unknown()])) },
  {
    description:
      '<p>The proposed access control configuration for an Amazon EFS file system. You can propose a configuration for a new Amazon EFS file system or an existing Amazon EFS file system that you own by specifying the Amazon EFS policy. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/using-fs.html">Using file systems in Amazon EFS</a>.</p> <ul> <li> <p>If the configuration is for an existing Amazon EFS file system and you do not specify the Amazon EFS policy, then the access preview uses the existing Amazon EFS policy for the file system.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon EFS file system without a policy.</p> </li> <li> <p>To propose deletion of an existing Amazon EFS file system policy, you can specify an empty string for the Amazon EFS policy.</p> </li> </ul>',
  },
)

export const KmsKeyPolicySchema = t.String()

export const KmsKeyPoliciesMapSchema = t.Record(t.String(), KmsKeyPolicySchema)

export const KmsGrantOperationSchema = t.UnionEnum(
  [
    'CreateGrant',
    'Decrypt',
    'DescribeKey',
    'Encrypt',
    'GenerateDataKey',
    'GenerateDataKeyPair',
    'GenerateDataKeyPairWithoutPlaintext',
    'GenerateDataKeyWithoutPlaintext',
    'GetPublicKey',
    'ReEncryptFrom',
    'ReEncryptTo',
    'RetireGrant',
    'Sign',
    'Verify',
  ],
  { default: undefined },
)

export const KmsGrantOperationsListSchema = t.Array(KmsGrantOperationSchema)

export const GranteePrincipalSchema = t.String()

export const RetiringPrincipalSchema = t.String()

export const KmsConstraintsValueSchema = t.String()

export const KmsConstraintsMapSchema = t.Record(t.String(), KmsConstraintsValueSchema)

export const KmsGrantConstraintsSchema = t.Object(
  {
    encryptionContextEquals: t.Optional(t.Intersect([KmsConstraintsMapSchema, t.Unknown()])),
    encryptionContextSubset: t.Optional(t.Intersect([KmsConstraintsMapSchema, t.Unknown()])),
  },
  {
    description:
      'Use this structure to propose allowing <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a> in the grant only when the operation request includes the specified <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">encryption context</a>. You can specify only one type of encryption context. An empty map is treated as not specified. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_GrantConstraints.html">GrantConstraints</a>.',
  },
)

export const IssuingAccountSchema = t.String()

export const KmsGrantConfigurationSchema = t.Object(
  {
    operations: t.Intersect([KmsGrantOperationsListSchema, t.Unknown()]),
    granteePrincipal: t.Intersect([GranteePrincipalSchema, t.Unknown()]),
    retiringPrincipal: t.Optional(t.Intersect([RetiringPrincipalSchema, t.Unknown()])),
    constraints: t.Optional(t.Intersect([KmsGrantConstraintsSchema, t.Unknown()])),
    issuingAccount: t.Intersect([IssuingAccountSchema, t.Unknown()]),
  },
  {
    description:
      'A proposed grant configuration for a KMS key. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateGrant.html">CreateGrant</a>.',
  },
)

export const KmsGrantConfigurationsListSchema = t.Array(KmsGrantConfigurationSchema)

export const KmsKeyConfigurationSchema = t.Object(
  {
    keyPolicies: t.Optional(t.Intersect([KmsKeyPoliciesMapSchema, t.Unknown()])),
    grants: t.Optional(t.Intersect([KmsGrantConfigurationsListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Proposed access control configuration for a KMS key. You can propose a configuration for a new KMS key or an existing KMS key that you own by specifying the key policy and KMS grant configuration. If the configuration is for an existing key and you do not specify the key policy, the access preview uses the existing policy for the key. If the access preview is for a new resource and you do not specify the key policy, then the access preview uses the default key policy. The proposed key policy cannot be an empty string. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html#key-policy-default">Default key policy</a>. For more information about key policy limits, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/resource-limits.html">Resource quotas</a>.</p> <p/>',
  },
)

export const RdsDbClusterSnapshotAccountIdSchema = t.String()

export const RdsDbClusterSnapshotAccountIdsListSchema = t.Array(RdsDbClusterSnapshotAccountIdSchema)

export const RdsDbClusterSnapshotAttributeValueSchema = t.Object(
  { accountIds: t.Optional(t.Intersect([RdsDbClusterSnapshotAccountIdsListSchema, t.Unknown()])) },
  { description: 'The values for a manual Amazon RDS DB cluster snapshot attribute.' },
)

export const RdsDbClusterSnapshotAttributesMapSchema = t.Record(
  t.String(),
  RdsDbClusterSnapshotAttributeValueSchema,
)

export const RdsDbClusterSnapshotKmsKeyIdSchema = t.String()

export const RdsDbClusterSnapshotConfigurationSchema = t.Object(
  {
    attributes: t.Optional(t.Intersect([RdsDbClusterSnapshotAttributesMapSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([RdsDbClusterSnapshotKmsKeyIdSchema, t.Unknown()])),
  },
  {
    description:
      'The proposed access control configuration for an Amazon RDS DB cluster snapshot. You can propose a configuration for a new Amazon RDS DB cluster snapshot or an Amazon RDS DB cluster snapshot that you own by specifying the <code>RdsDbClusterSnapshotAttributeValue</code> and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ModifyDBClusterSnapshotAttribute.html">ModifyDBClusterSnapshotAttribute</a>.',
  },
)

export const RdsDbSnapshotAccountIdSchema = t.String()

export const RdsDbSnapshotAccountIdsListSchema = t.Array(RdsDbSnapshotAccountIdSchema)

export const RdsDbSnapshotAttributeValueSchema = t.Object(
  { accountIds: t.Optional(t.Intersect([RdsDbSnapshotAccountIdsListSchema, t.Unknown()])) },
  {
    description:
      'The name and values of a manual Amazon RDS DB snapshot attribute. Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot.',
  },
)

export const RdsDbSnapshotAttributesMapSchema = t.Record(
  t.String(),
  RdsDbSnapshotAttributeValueSchema,
)

export const RdsDbSnapshotKmsKeyIdSchema = t.String()

export const RdsDbSnapshotConfigurationSchema = t.Object(
  {
    attributes: t.Optional(t.Intersect([RdsDbSnapshotAttributesMapSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([RdsDbSnapshotKmsKeyIdSchema, t.Unknown()])),
  },
  {
    description:
      'The proposed access control configuration for an Amazon RDS DB snapshot. You can propose a configuration for a new Amazon RDS DB snapshot or an Amazon RDS DB snapshot that you own by specifying the <code>RdsDbSnapshotAttributeValue</code> and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ModifyDBSnapshotAttribute.html">ModifyDBSnapshotAttribute</a>.',
  },
)

export const SecretsManagerSecretKmsIdSchema = t.String()

export const SecretsManagerSecretPolicySchema = t.String()

export const SecretsManagerSecretConfigurationSchema = t.Object(
  {
    kmsKeyId: t.Optional(t.Intersect([SecretsManagerSecretKmsIdSchema, t.Unknown()])),
    secretPolicy: t.Optional(t.Intersect([SecretsManagerSecretPolicySchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration for a Secrets Manager secret. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_CreateSecret.html">CreateSecret</a>.</p> <p>You can propose a configuration for a new secret or an existing secret that you own by specifying the secret policy and optional KMS encryption key. If the configuration is for an existing secret and you do not specify the secret policy, the access preview uses the existing policy for the secret. If the access preview is for a new resource and you do not specify the policy, the access preview assumes a secret without a policy. To propose deletion of an existing policy, you can specify an empty string. If the proposed configuration is for a new secret and you do not specify the KMS key ID, the access preview uses the Amazon Web Services managed key <code>aws/secretsmanager</code>. If you specify an empty string for the KMS key ID, the access preview uses the Amazon Web Services managed key of the Amazon Web Services account. For more information about secret policy limits, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_limits.html">Quotas for Secrets Manager.</a>.</p>',
  },
)

export const S3BucketPolicySchema = t.String()

export const AclPermissionSchema = t.UnionEnum(
  ['READ', 'WRITE', 'READ_ACP', 'WRITE_ACP', 'FULL_CONTROL'],
  { default: undefined },
)

export const AclCanonicalIdSchema = t.String()

export const AclUriSchema = t.String()

export const AclGranteeSchema = t.Object(
  {
    id: t.Optional(t.Intersect([AclCanonicalIdSchema, t.Unknown()])),
    uri: t.Optional(t.Intersect([AclUriSchema, t.Unknown()])),
  },
  {
    description:
      'You specify each grantee as a type-value pair using one of these types. You can specify only one type of grantee. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketAcl.html">PutBucketAcl</a>.',
  },
)

export const S3BucketAclGrantConfigurationSchema = t.Object(
  {
    permission: t.Intersect([AclPermissionSchema, t.Unknown()]),
    grantee: t.Intersect([AclGranteeSchema, t.Unknown()]),
  },
  {
    description:
      'A proposed access control list grant configuration for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#setting-acls">How to Specify an ACL</a>.',
  },
)

export const S3BucketAclGrantConfigurationsListSchema = t.Array(S3BucketAclGrantConfigurationSchema)

export const BooleanSchema = t.Boolean()

export const S3PublicAccessBlockConfigurationSchema = t.Object(
  {
    ignorePublicAcls: t.Intersect([BooleanSchema, t.Unknown()]),
    restrictPublicBuckets: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      'The <code>PublicAccessBlock</code> configuration to apply to this Amazon S3 bucket. If the proposed configuration is for an existing Amazon S3 bucket and the configuration is not specified, the access preview uses the existing setting. If the proposed configuration is for a new bucket and the configuration is not specified, the access preview uses <code>false</code>. If the proposed configuration is for a new access point or multi-region access point and the access point BPA configuration is not specified, the access preview uses <code>true</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-publicaccessblockconfiguration.html">PublicAccessBlockConfiguration</a>. ',
  },
)

export const AccessPointPolicySchema = t.String()

export const VpcIdSchema = t.String({ pattern: 'vpc-([0-9a-f]){8}(([0-9a-f]){9})?' })

export const VpcConfigurationSchema = t.Object(
  { vpcId: t.Intersect([VpcIdSchema, t.Unknown()]) },
  {
    description:
      'The proposed virtual private cloud (VPC) configuration for the Amazon S3 access point. VPC configuration does not apply to multi-region access points. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_VpcConfiguration.html">VpcConfiguration</a>. ',
  },
)

export const InternetConfigurationSchema = t.Object(
  {},
  {
    description:
      'This configuration sets the network origin for the Amazon S3 access point or multi-region access point to <code>Internet</code>.',
  },
)

export const NetworkOriginConfigurationSchema = t.Object(
  {
    vpcConfiguration: t.Optional(VpcConfigurationSchema),
    internetConfiguration: t.Optional(t.Intersect([InternetConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'The proposed <code>InternetConfiguration</code> or <code>VpcConfiguration</code> to apply to the Amazon S3 access point. <code>VpcConfiguration</code> does not apply to multi-region access points. You can make the access point accessible from the internet, or you can specify that all requests made through that access point must originate from a specific virtual private cloud (VPC). You can specify only one type of network configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/creating-access-points.html">Creating access points</a>.',
  },
)

export const S3AccessPointConfigurationSchema = t.Object(
  {
    accessPointPolicy: t.Optional(t.Intersect([AccessPointPolicySchema, t.Unknown()])),
    publicAccessBlock: t.Optional(
      t.Intersect([S3PublicAccessBlockConfigurationSchema, t.Unknown()]),
    ),
    networkOrigin: t.Optional(t.Intersect([NetworkOriginConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for an Amazon S3 access point or multi-region access point for the bucket. You can propose up to 10 access points or multi-region access points per bucket. If the proposed Amazon S3 access point configuration is for an existing bucket, the access preview uses the proposed access point configuration in place of the existing access points. To propose an access point without a policy, you can provide an empty string as the access point policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/creating-access-points.html">Creating access points</a>. For more information about access point policy limits, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-points-restrictions-limitations.html">Access points restrictions and limitations</a>.',
  },
)

export const S3AccessPointConfigurationsMapSchema = t.Record(
  t.String(),
  S3AccessPointConfigurationSchema,
)

export const S3BucketConfigurationSchema = t.Object(
  {
    bucketPolicy: t.Optional(t.Intersect([S3BucketPolicySchema, t.Unknown()])),
    bucketAclGrants: t.Optional(
      t.Intersect([S3BucketAclGrantConfigurationsListSchema, t.Unknown()]),
    ),
    bucketPublicAccessBlock: t.Optional(
      t.Intersect([S3PublicAccessBlockConfigurationSchema, t.Unknown()]),
    ),
    accessPoints: t.Optional(t.Intersect([S3AccessPointConfigurationsMapSchema, t.Unknown()])),
  },
  {
    description:
      'Proposed access control configuration for an Amazon S3 bucket. You can propose a configuration for a new Amazon S3 bucket or an existing Amazon S3 bucket that you own by specifying the Amazon S3 bucket policy, bucket ACLs, bucket BPA settings, Amazon S3 access points, and multi-region access points attached to the bucket. If the configuration is for an existing Amazon S3 bucket and you do not specify the Amazon S3 bucket policy, the access preview uses the existing policy attached to the bucket. If the access preview is for a new resource and you do not specify the Amazon S3 bucket policy, the access preview assumes a bucket without a policy. To propose deletion of an existing bucket policy, you can specify an empty string. For more information about bucket policy limits, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/example-bucket-policies.html">Bucket Policy Examples</a>.',
  },
)

export const SnsTopicPolicySchema = t.String({ minLength: 0, maxLength: 30720 })

export const SnsTopicConfigurationSchema = t.Object(
  { topicPolicy: t.Optional(t.Intersect([SnsTopicPolicySchema, t.Unknown()])) },
  {
    description:
      'The proposed access control configuration for an Amazon SNS topic. You can propose a configuration for a new Amazon SNS topic or an existing Amazon SNS topic that you own by specifying the policy. If the configuration is for an existing Amazon SNS topic and you do not specify the Amazon SNS policy, then the access preview uses the existing Amazon SNS policy for the topic. If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon SNS topic without a policy. To propose deletion of an existing Amazon SNS topic policy, you can specify an empty string for the Amazon SNS policy. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Topic.html">Topic</a>.',
  },
)

export const SqsQueuePolicySchema = t.String()

export const SqsQueueConfigurationSchema = t.Object(
  { queuePolicy: t.Optional(t.Intersect([SqsQueuePolicySchema, t.Unknown()])) },
  {
    description:
      'The proposed access control configuration for an Amazon SQS queue. You can propose a configuration for a new Amazon SQS queue or an existing Amazon SQS queue that you own by specifying the Amazon SQS policy. If the configuration is for an existing Amazon SQS queue and you do not specify the Amazon SQS policy, the access preview uses the existing Amazon SQS policy for the queue. If the access preview is for a new resource and you do not specify the policy, the access preview assumes an Amazon SQS queue without a policy. To propose deletion of an existing Amazon SQS queue policy, you can specify an empty string for the Amazon SQS policy. For more information about Amazon SQS policy limits, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-policies.html">Quotas related to policies</a>.',
  },
)

export const ConfigurationSchema = t.Object(
  {
    ebsSnapshot: t.Optional(t.Intersect([EbsSnapshotConfigurationSchema, t.Unknown()])),
    ecrRepository: t.Optional(t.Intersect([EcrRepositoryConfigurationSchema, t.Unknown()])),
    iamRole: t.Optional(t.Intersect([IamRoleConfigurationSchema, t.Unknown()])),
    efsFileSystem: t.Optional(t.Intersect([EfsFileSystemConfigurationSchema, t.Unknown()])),
    kmsKey: t.Optional(t.Intersect([KmsKeyConfigurationSchema, t.Unknown()])),
    rdsDbClusterSnapshot: t.Optional(
      t.Intersect([RdsDbClusterSnapshotConfigurationSchema, t.Unknown()]),
    ),
    rdsDbSnapshot: t.Optional(t.Intersect([RdsDbSnapshotConfigurationSchema, t.Unknown()])),
    secretsManagerSecret: t.Optional(
      t.Intersect([SecretsManagerSecretConfigurationSchema, t.Unknown()]),
    ),
    s3Bucket: t.Optional(t.Intersect([S3BucketConfigurationSchema, t.Unknown()])),
    snsTopic: t.Optional(t.Intersect([SnsTopicConfigurationSchema, t.Unknown()])),
    sqsQueue: t.Optional(t.Intersect([SqsQueueConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'Access control configuration structures for your resource. You specify the configuration as a type-value pair. You can specify only one type of access control configuration.',
  },
)

export const ConflictExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const AnalyzerArnSchema = t.String({
  pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
})

export const CreateAnalyzerResponseSchema = t.Object(
  { arn: t.Optional(t.Intersect([AnalyzerArnSchema, t.Unknown()])) },
  { description: 'The response to the request to create an analyzer.' },
)

export const NameSchema = t.String({
  pattern: '[A-Za-z][A-Za-z0-9_.-]*',
  minLength: 1,
  maxLength: 255,
})

export const StringSchema = t.String()

export const ValueListSchema = t.Array(StringSchema, { minItems: 1, maxItems: 20 })

export const CriterionSchema = t.Object(
  {
    eq: t.Optional(t.Intersect([ValueListSchema, t.Unknown()])),
    neq: t.Optional(t.Intersect([ValueListSchema, t.Unknown()])),
    contains: t.Optional(t.Intersect([ValueListSchema, t.Unknown()])),
    exists: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The criteria to use in the filter that defines the archive rule. For more information on available filter keys, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a>.',
  },
)

export const FilterCriteriaMapSchema = t.Record(t.String(), CriterionSchema)

export const InlineArchiveRuleSchema = t.Object(
  {
    ruleName: t.Intersect([NameSchema, t.Unknown()]),
    filter: t.Intersect([FilterCriteriaMapSchema, t.Unknown()]),
  },
  {
    description:
      'An criterion statement in an archive rule. Each archive rule may have multiple criteria.',
  },
)

export const ConfigurationsMapSchema = t.Record(t.String(), ConfigurationSchema)

export const TimestampSchema = t.Date()

export const AccessPreviewStatusSchema = t.UnionEnum(['COMPLETED', 'CREATING', 'FAILED'], {
  default: undefined,
})

export const AccessPreviewStatusReasonCodeSchema = t.UnionEnum(
  ['INTERNAL_ERROR', 'INVALID_CONFIGURATION'],
  { default: undefined },
)

export const AccessPreviewStatusReasonSchema = t.Object(
  { code: t.Intersect([AccessPreviewStatusReasonCodeSchema, t.Unknown()]) },
  {
    description:
      'Provides more details about the current status of the access preview. For example, if the creation of the access preview fails, a <code>Failed</code> status is returned. This failure can be due to an internal issue with the analysis or due to an invalid proposed resource configuration.',
  },
)

export const AccessPreviewSchema = t.Object(
  {
    id: t.Intersect([AccessPreviewIdSchema, t.Unknown()]),
    analyzerArn: t.Intersect([AnalyzerArnSchema, t.Unknown()]),
    configurations: t.Intersect([ConfigurationsMapSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([AccessPreviewStatusSchema, t.Unknown()]),
    statusReason: t.Optional(t.Intersect([AccessPreviewStatusReasonSchema, t.Unknown()])),
  },
  { description: 'Contains information about an access preview.' },
)

export const GetAccessPreviewResponseSchema = t.Object({
  accessPreview: t.Intersect([AccessPreviewSchema, t.Unknown()]),
})

export const ResourceArnSchema = t.String({ pattern: 'arn:[^:]*:[^:]*:[^:]*:[^:]*:.*' })

export const ResourceTypeSchema = t.UnionEnum(
  [
    'AWS::S3::Bucket',
    'AWS::IAM::Role',
    'AWS::SQS::Queue',
    'AWS::Lambda::Function',
    'AWS::Lambda::LayerVersion',
    'AWS::KMS::Key',
    'AWS::SecretsManager::Secret',
    'AWS::EFS::FileSystem',
    'AWS::EC2::Snapshot',
    'AWS::ECR::Repository',
    'AWS::RDS::DBSnapshot',
    'AWS::RDS::DBClusterSnapshot',
    'AWS::SNS::Topic',
  ],
  { default: undefined },
)

export const ActionListSchema = t.Array(StringSchema)

export const SharedViaListSchema = t.Array(StringSchema)

export const FindingStatusSchema = t.UnionEnum(['ACTIVE', 'ARCHIVED', 'RESOLVED'], {
  default: undefined,
})

export const AnalyzedResourceSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    analyzedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    updatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    isPublic: t.Intersect([BooleanSchema, t.Unknown()]),
    actions: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
    sharedVia: t.Optional(t.Intersect([SharedViaListSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([FindingStatusSchema, t.Unknown()])),
    resourceOwnerAccount: t.Intersect([StringSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains details about the analyzed resource.' },
)

export const GetAnalyzedResourceResponseSchema = t.Object(
  { resource: t.Optional(t.Intersect([AnalyzedResourceSchema, t.Unknown()])) },
  { description: 'The response to the request.' },
)

export const TypeSchema = t.UnionEnum(['ACCOUNT', 'ORGANIZATION'], { default: undefined })

export const TagsMapSchema = t.Record(t.String(), StringSchema)

export const AnalyzerStatusSchema = t.UnionEnum(['ACTIVE', 'CREATING', 'DISABLED', 'FAILED'], {
  default: undefined,
})

export const ReasonCodeSchema = t.UnionEnum(
  [
    'AWS_SERVICE_ACCESS_DISABLED',
    'DELEGATED_ADMINISTRATOR_DEREGISTERED',
    'ORGANIZATION_DELETED',
    'SERVICE_LINKED_ROLE_CREATION_FAILED',
  ],
  { default: undefined },
)

export const StatusReasonSchema = t.Object(
  { code: t.Intersect([ReasonCodeSchema, t.Unknown()]) },
  {
    description:
      'Provides more details about the current status of the analyzer. For example, if the creation for the analyzer fails, a <code>Failed</code> status is returned. For an analyzer with organization as the type, this failure can be due to an issue with creating the service-linked roles required in the member accounts of the Amazon Web Services organization.',
  },
)

export const AnalyzerSummarySchema = t.Object(
  {
    arn: t.Intersect([AnalyzerArnSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    type: t.Intersect([TypeSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastResourceAnalyzed: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastResourceAnalyzedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    status: t.Intersect([AnalyzerStatusSchema, t.Unknown()]),
    statusReason: t.Optional(t.Intersect([StatusReasonSchema, t.Unknown()])),
  },
  { description: 'Contains information about the analyzer.' },
)

export const GetAnalyzerResponseSchema = t.Object(
  { analyzer: t.Intersect([AnalyzerSummarySchema, t.Unknown()]) },
  { description: 'The response to the request.' },
)

export const ArchiveRuleSummarySchema = t.Object(
  {
    ruleName: t.Intersect([NameSchema, t.Unknown()]),
    filter: t.Intersect([FilterCriteriaMapSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    updatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains information about an archive rule.' },
)

export const GetArchiveRuleResponseSchema = t.Object(
  { archiveRule: ArchiveRuleSummarySchema },
  { description: 'The response to the request.' },
)

export const FindingIdSchema = t.String()

export const PrincipalMapSchema = t.Record(t.String(), StringSchema)

export const ConditionKeyMapSchema = t.Record(t.String(), StringSchema)

export const FindingSourceTypeSchema = t.UnionEnum(
  ['POLICY', 'BUCKET_ACL', 'S3_ACCESS_POINT', 'S3_ACCESS_POINT_ACCOUNT'],
  { default: undefined },
)

export const FindingSourceDetailSchema = t.Object(
  {
    accessPointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    accessPointAccount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Includes details about how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
  },
)

export const FindingSourceSchema = t.Object(
  {
    type: t.Intersect([FindingSourceTypeSchema, t.Unknown()]),
    detail: t.Optional(t.Intersect([FindingSourceDetailSchema, t.Unknown()])),
  },
  {
    description:
      'The source of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
  },
)

export const FindingSourceListSchema = t.Array(FindingSourceSchema)

export const FindingSchema = t.Object(
  {
    id: t.Intersect([FindingIdSchema, t.Unknown()]),
    principal: t.Optional(t.Intersect([PrincipalMapSchema, t.Unknown()])),
    action: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
    resource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isPublic: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    condition: t.Intersect([ConditionKeyMapSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    analyzedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    updatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([FindingStatusSchema, t.Unknown()]),
    resourceOwnerAccount: t.Intersect([StringSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sources: t.Optional(t.Intersect([FindingSourceListSchema, t.Unknown()])),
  },
  { description: 'Contains information about a finding.' },
)

export const GetFindingResponseSchema = t.Object(
  { finding: t.Optional(t.Intersect([FindingSchema, t.Unknown()])) },
  { description: 'The response to the request.' },
)

export const JobIdSchema = t.String()

export const JobStatusSchema = t.UnionEnum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'CANCELED'], {
  default: undefined,
})

export const JobErrorCodeSchema = t.UnionEnum(
  [
    'AUTHORIZATION_ERROR',
    'RESOURCE_NOT_FOUND_ERROR',
    'SERVICE_QUOTA_EXCEEDED_ERROR',
    'SERVICE_ERROR',
  ],
  { default: undefined },
)

export const JobErrorSchema = t.Object(
  {
    code: t.Intersect([JobErrorCodeSchema, t.Unknown()]),
    message: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Contains the details about the policy generation error.' },
)

export const JobDetailsSchema = t.Object(
  {
    jobId: t.Intersect([JobIdSchema, t.Unknown()]),
    status: t.Intersect([JobStatusSchema, t.Unknown()]),
    startedOn: t.Intersect([TimestampSchema, t.Unknown()]),
    completedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    jobError: t.Optional(t.Intersect([JobErrorSchema, t.Unknown()])),
  },
  { description: 'Contains details about the policy generation request.' },
)

export const GeneratedPolicySchema = t.Object(
  { policy: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Contains the text for the generated policy.' },
)

export const GeneratedPolicyListSchema = t.Array(GeneratedPolicySchema)

export const GeneratedPolicyResultSchema = t.Object(
  {
    properties: t.Unknown(),
    generatedPolicies: t.Optional(t.Intersect([GeneratedPolicyListSchema, t.Unknown()])),
  },
  { description: 'Contains the text for the generated policy and its details.' },
)

export const GetGeneratedPolicyResponseSchema = t.Object({
  jobDetails: t.Intersect([JobDetailsSchema, t.Unknown()]),
  generatedPolicyResult: t.Intersect([GeneratedPolicyResultSchema, t.Unknown()]),
})

export const AccessPreviewFindingIdSchema = t.String()

export const FindingChangeTypeSchema = t.UnionEnum(['CHANGED', 'NEW', 'UNCHANGED'], {
  default: undefined,
})

export const AccessPreviewFindingSchema = t.Object(
  {
    id: t.Intersect([AccessPreviewFindingIdSchema, t.Unknown()]),
    existingFindingId: t.Optional(t.Intersect([FindingIdSchema, t.Unknown()])),
    existingFindingStatus: t.Optional(t.Intersect([FindingStatusSchema, t.Unknown()])),
    principal: t.Optional(t.Intersect([PrincipalMapSchema, t.Unknown()])),
    action: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
    condition: t.Optional(t.Intersect([ConditionKeyMapSchema, t.Unknown()])),
    resource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isPublic: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    changeType: t.Intersect([FindingChangeTypeSchema, t.Unknown()]),
    status: t.Intersect([FindingStatusSchema, t.Unknown()]),
    resourceOwnerAccount: t.Intersect([StringSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sources: t.Optional(t.Intersect([FindingSourceListSchema, t.Unknown()])),
  },
  { description: 'An access preview finding generated by the access preview.' },
)

export const AccessPreviewFindingsListSchema = t.Array(AccessPreviewFindingSchema)

export const TokenSchema = t.String()

export const ListAccessPreviewFindingsResponseSchema = t.Object({
  findings: t.Intersect([AccessPreviewFindingsListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const AccessPreviewSummarySchema = t.Object(
  {
    id: t.Intersect([AccessPreviewIdSchema, t.Unknown()]),
    analyzerArn: t.Intersect([AnalyzerArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([AccessPreviewStatusSchema, t.Unknown()]),
    statusReason: t.Optional(AccessPreviewStatusReasonSchema),
  },
  { description: 'Contains a summary of information about an access preview.' },
)

export const AccessPreviewsListSchema = t.Array(AccessPreviewSummarySchema)

export const ListAccessPreviewsResponseSchema = t.Object({
  accessPreviews: t.Intersect([AccessPreviewsListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const AnalyzedResourceSummarySchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    resourceOwnerAccount: t.Intersect([StringSchema, t.Unknown()]),
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
  },
  { description: 'Contains the ARN of the analyzed resource.' },
)

export const AnalyzedResourcesListSchema = t.Array(AnalyzedResourceSummarySchema)

export const ListAnalyzedResourcesResponseSchema = t.Object(
  {
    analyzedResources: t.Intersect([AnalyzedResourcesListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { description: 'The response to the request.' },
)

export const AnalyzersListSchema = t.Array(AnalyzerSummarySchema)

export const ListAnalyzersResponseSchema = t.Object(
  {
    analyzers: t.Intersect([AnalyzersListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { description: 'The response to the request.' },
)

export const ArchiveRulesListSchema = t.Array(ArchiveRuleSummarySchema)

export const ListArchiveRulesResponseSchema = t.Object(
  {
    archiveRules: t.Intersect([ArchiveRulesListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { description: 'The response to the request.' },
)

export const FindingSummarySchema = t.Object(
  {
    id: t.Intersect([FindingIdSchema, t.Unknown()]),
    principal: t.Optional(t.Intersect([PrincipalMapSchema, t.Unknown()])),
    action: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
    resource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isPublic: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    condition: t.Intersect([ConditionKeyMapSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    analyzedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    updatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([FindingStatusSchema, t.Unknown()]),
    resourceOwnerAccount: t.Intersect([StringSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sources: t.Optional(t.Intersect([FindingSourceListSchema, t.Unknown()])),
  },
  { description: 'Contains information about a finding.' },
)

export const FindingsListSchema = t.Array(FindingSummarySchema)

export const ListFindingsResponseSchema = t.Object(
  {
    findings: t.Intersect([FindingsListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { description: 'The response to the request.' },
)

export const OrderBySchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const PrincipalArnSchema = t.String({ pattern: 'arn:[^:]*:iam::[^:]*:(role|user)/.{1,576}' })

export const PolicyGenerationSchema = t.Object(
  {
    jobId: t.Intersect([JobIdSchema, t.Unknown()]),
    principalArn: t.Intersect([PrincipalArnSchema, t.Unknown()]),
    status: t.Intersect([JobStatusSchema, t.Unknown()]),
    startedOn: t.Intersect([TimestampSchema, t.Unknown()]),
    completedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains details about the policy generation status and properties.' },
)

export const PolicyGenerationListSchema = t.Array(PolicyGenerationSchema)

export const ListPolicyGenerationsResponseSchema = t.Object({
  policyGenerations: t.Intersect([PolicyGenerationListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object(
  { tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])) },
  { description: 'The response to the request.' },
)

export const StartPolicyGenerationResponseSchema = t.Object({
  jobId: t.Intersect([JobIdSchema, t.Unknown()]),
})

export const CloudTrailArnSchema = t.String({
  pattern: 'arn:[^:]*:cloudtrail:[^:]*:[^:]*:trail/.{1,576}',
})

export const RegionListSchema = t.Array(StringSchema)

export const TrailSchema = t.Object(
  {
    cloudTrailArn: t.Intersect([CloudTrailArnSchema, t.Unknown()]),
    regions: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])),
    allRegions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description: 'Contains details about the CloudTrail trail being analyzed to generate a policy.',
  },
)

export const TrailListSchema = t.Array(TrailSchema)

export const RoleArnSchema = t.String({ pattern: 'arn:[^:]*:iam::[^:]*:role/.{1,576}' })

export const TagResourceResponseSchema = t.Object(
  {},
  { description: 'The response to the request.' },
)

export const UntagResourceResponseSchema = t.Object(
  {},
  { description: 'The response to the request.' },
)

export const ValidatePolicyFindingTypeSchema = t.UnionEnum(
  ['ERROR', 'SECURITY_WARNING', 'SUGGESTION', 'WARNING'],
  { default: undefined },
)

export const IssueCodeSchema = t.String()

export const LearnMoreLinkSchema = t.String()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const SubstringSchema = t.Object(
  {
    start: t.Intersect([IntegerSchema, t.Unknown()]),
    length: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'A reference to a substring of a literal string in a JSON document.' },
)

export const PathElementSchema = t.Object(
  {
    index: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    substring: t.Optional(t.Intersect([SubstringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A single element in a path through the JSON representation of a policy.' },
)

export const PathElementListSchema = t.Array(PathElementSchema)

export const PositionSchema = t.Object(
  {
    line: t.Intersect([IntegerSchema, t.Unknown()]),
    column: t.Intersect([IntegerSchema, t.Unknown()]),
    offset: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'A position in a policy.' },
)

export const SpanSchema = t.Object(
  {
    start: t.Intersect([PositionSchema, t.Unknown()]),
    end: t.Intersect([PositionSchema, t.Unknown()]),
  },
  {
    description:
      'A span in a policy. The span consists of a start position (inclusive) and end position (exclusive).',
  },
)

export const LocationSchema = t.Object(
  {
    path: t.Intersect([PathElementListSchema, t.Unknown()]),
    span: t.Intersect([SpanSchema, t.Unknown()]),
  },
  {
    description:
      'A location in a policy that is represented as a path through the JSON representation and a corresponding span.',
  },
)

export const LocationListSchema = t.Array(LocationSchema)

export const ValidatePolicyFindingSchema = t.Object(
  {
    findingDetails: t.Intersect([StringSchema, t.Unknown()]),
    findingType: t.Intersect([ValidatePolicyFindingTypeSchema, t.Unknown()]),
    issueCode: t.Intersect([IssueCodeSchema, t.Unknown()]),
    learnMoreLink: t.Intersect([LearnMoreLinkSchema, t.Unknown()]),
    locations: t.Intersect([LocationListSchema, t.Unknown()]),
  },
  {
    description:
      'A finding in a policy. Each finding is an actionable recommendation that can be used to improve the policy.',
  },
)

export const ValidatePolicyFindingListSchema = t.Array(ValidatePolicyFindingSchema)

export const ValidatePolicyResponseSchema = t.Object({
  findings: t.Intersect([ValidatePolicyFindingListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const AccessPointArnSchema = t.String({ pattern: 'arn:[^:]*:s3:[^:]*:[^:]*:accesspoint/.*' })

export const ApplyArchiveRuleRequestSchema = t.Object(
  {
    analyzerArn: t.Intersect([AnalyzerArnSchema, t.Unknown()]),
    ruleName: t.Intersect([NameSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ApplyArchiveRuleRequest', description: 'Retroactively applies an archive rule.' },
)

export const CancelPolicyGenerationRequestSchema = t.Object(
  {},
  { title: 'CancelPolicyGenerationRequest' },
)

export const CloudTrailDetailsSchema = t.Object(
  {
    trails: t.Intersect([TrailListSchema, t.Unknown()]),
    accessRole: t.Intersect([RoleArnSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information about CloudTrail access.' },
)

export const TrailPropertiesSchema = t.Object(
  {
    cloudTrailArn: t.Intersect([CloudTrailArnSchema, t.Unknown()]),
    regions: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])),
    allRegions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description: 'Contains details about the CloudTrail trail being analyzed to generate a policy.',
  },
)

export const TrailPropertiesListSchema = t.Array(TrailPropertiesSchema)

export const CloudTrailPropertiesSchema = t.Object(
  {
    trailProperties: t.Intersect([TrailPropertiesListSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains information about CloudTrail access.' },
)

export const ConfigurationsMapKeySchema = t.String()

export const CreateAccessPreviewRequestSchema = t.Object(
  {
    analyzerArn: t.Intersect([AnalyzerArnSchema, t.Unknown()]),
    configurations: t.Intersect([ConfigurationsMapSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateAccessPreviewRequest' },
)

export const InlineArchiveRulesListSchema = t.Array(InlineArchiveRuleSchema)

export const CreateAnalyzerRequestSchema = t.Object(
  {
    analyzerName: t.Intersect([NameSchema, t.Unknown()]),
    type: t.Intersect([TypeSchema, t.Unknown()]),
    archiveRules: t.Optional(t.Intersect([InlineArchiveRulesListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateAnalyzerRequest', description: 'Creates an analyzer.' },
)

export const CreateArchiveRuleRequestSchema = t.Object(
  {
    ruleName: t.Intersect([NameSchema, t.Unknown()]),
    filter: t.Intersect([FilterCriteriaMapSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateArchiveRuleRequest', description: 'Creates an archive rule.' },
)

export const DeleteAnalyzerRequestSchema = t.Object(
  {},
  { title: 'DeleteAnalyzerRequest', description: 'Deletes an analyzer.' },
)

export const DeleteArchiveRuleRequestSchema = t.Object(
  {},
  { title: 'DeleteArchiveRuleRequest', description: 'Deletes an archive rule.' },
)

export const FindingIdListSchema = t.Array(FindingIdSchema)

export const FindingStatusUpdateSchema = t.UnionEnum(['ACTIVE', 'ARCHIVED'], { default: undefined })

export const GeneratedPolicyPropertiesSchema = t.Object(
  {
    isComplete: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    principalArn: t.Intersect([PrincipalArnSchema, t.Unknown()]),
    cloudTrailProperties: t.Optional(t.Intersect([CloudTrailPropertiesSchema, t.Unknown()])),
  },
  { description: 'Contains the generated policy details.' },
)

export const GetAccessPreviewRequestSchema = t.Object({}, { title: 'GetAccessPreviewRequest' })

export const GetAnalyzedResourceRequestSchema = t.Object(
  {},
  { title: 'GetAnalyzedResourceRequest', description: 'Retrieves an analyzed resource.' },
)

export const GetAnalyzerRequestSchema = t.Object(
  {},
  { title: 'GetAnalyzerRequest', description: 'Retrieves an analyzer.' },
)

export const GetArchiveRuleRequestSchema = t.Object(
  {},
  { title: 'GetArchiveRuleRequest', description: 'Retrieves an archive rule.' },
)

export const GetFindingRequestSchema = t.Object(
  {},
  { title: 'GetFindingRequest', description: 'Retrieves a finding.' },
)

export const GetGeneratedPolicyRequestSchema = t.Object({}, { title: 'GetGeneratedPolicyRequest' })

export const KmsConstraintsKeySchema = t.String()

export const ListAccessPreviewFindingsRequestSchema = t.Object(
  {
    analyzerArn: t.Intersect([AnalyzerArnSchema, t.Unknown()]),
    filter: t.Optional(t.Intersect([FilterCriteriaMapSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'ListAccessPreviewFindingsRequest' },
)

export const ListAccessPreviewsRequestSchema = t.Object({}, { title: 'ListAccessPreviewsRequest' })

export const ListAnalyzedResourcesRequestSchema = t.Object(
  {
    analyzerArn: t.Intersect([AnalyzerArnSchema, t.Unknown()]),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    title: 'ListAnalyzedResourcesRequest',
    description: 'Retrieves a list of resources that have been analyzed.',
  },
)

export const ListAnalyzersRequestSchema = t.Object(
  {},
  { title: 'ListAnalyzersRequest', description: 'Retrieves a list of analyzers.' },
)

export const ListArchiveRulesRequestSchema = t.Object(
  {},
  {
    title: 'ListArchiveRulesRequest',
    description: 'Retrieves a list of archive rules created for the specified analyzer.',
  },
)

export const SortCriteriaSchema = t.Object(
  {
    attributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
  },
  { description: 'The criteria used to sort.' },
)

export const ListFindingsRequestSchema = t.Object(
  {
    analyzerArn: t.Intersect([AnalyzerArnSchema, t.Unknown()]),
    filter: t.Optional(t.Intersect([FilterCriteriaMapSchema, t.Unknown()])),
    sort: t.Optional(t.Intersect([SortCriteriaSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    title: 'ListFindingsRequest',
    description: 'Retrieves a list of findings generated by the specified analyzer.',
  },
)

export const ListPolicyGenerationsRequestMaxResultsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const ListPolicyGenerationsRequestSchema = t.Object(
  {},
  { title: 'ListPolicyGenerationsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  {
    title: 'ListTagsForResourceRequest',
    description: 'Retrieves a list of tags applied to the specified resource.',
  },
)

export const LocaleSchema = t.UnionEnum(
  ['DE', 'EN', 'ES', 'FR', 'IT', 'JA', 'KO', 'PT_BR', 'ZH_CN', 'ZH_TW'],
  { default: undefined },
)

export const PolicyDocumentSchema = t.String()

export const PolicyGenerationDetailsSchema = t.Object(
  { principalArn: t.Intersect([PrincipalArnSchema, t.Unknown()]) },
  {
    description: 'Contains the ARN details about the IAM entity for which the policy is generated.',
  },
)

export const PolicyNameSchema = t.String()

export const PolicyTypeSchema = t.UnionEnum(
  ['IDENTITY_POLICY', 'RESOURCE_POLICY', 'SERVICE_CONTROL_POLICY'],
  { default: undefined },
)

export const RdsDbClusterSnapshotAttributeNameSchema = t.String()

export const RdsDbSnapshotAttributeNameSchema = t.String()

export const StartPolicyGenerationRequestSchema = t.Object(
  {
    policyGenerationDetails: t.Intersect([PolicyGenerationDetailsSchema, t.Unknown()]),
    cloudTrailDetails: t.Optional(t.Intersect([CloudTrailDetailsSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'StartPolicyGenerationRequest' },
)

export const StartResourceScanRequestSchema = t.Object(
  {
    analyzerArn: t.Intersect([AnalyzerArnSchema, t.Unknown()]),
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    resourceOwnerAccount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'StartResourceScanRequest',
    description: 'Starts a scan of the policies applied to the specified resource.',
  },
)

export const TagKeysSchema = t.Array(StringSchema)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagsMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest', description: 'Adds a tag to the specified resource.' },
)

export const UntagResourceRequestSchema = t.Object(
  {},
  { title: 'UntagResourceRequest', description: 'Removes a tag from the specified resource.' },
)

export const UpdateArchiveRuleRequestSchema = t.Object(
  {
    filter: t.Intersect([FilterCriteriaMapSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateArchiveRuleRequest', description: 'Updates the specified archive rule.' },
)

export const UpdateFindingsRequestSchema = t.Object(
  {
    analyzerArn: t.Intersect([AnalyzerArnSchema, t.Unknown()]),
    status: t.Intersect([FindingStatusUpdateSchema, t.Unknown()]),
    ids: t.Optional(t.Intersect([FindingIdListSchema, t.Unknown()])),
    resourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'UpdateFindingsRequest',
    description: 'Updates findings with the new values provided in the request.',
  },
)

export const ValidatePolicyResourceTypeSchema = t.UnionEnum(
  [
    'AWS::S3::Bucket',
    'AWS::S3::AccessPoint',
    'AWS::S3::MultiRegionAccessPoint',
    'AWS::S3ObjectLambda::AccessPoint',
    'AWS::IAM::AssumeRolePolicyDocument',
  ],
  { default: undefined },
)

export const ValidatePolicyRequestSchema = t.Object(
  {
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
    policyDocument: t.Intersect([PolicyDocumentSchema, t.Unknown()]),
    policyType: t.Intersect([PolicyTypeSchema, t.Unknown()]),
    validatePolicyResourceType: t.Optional(
      t.Intersect([ValidatePolicyResourceTypeSchema, t.Unknown()]),
    ),
  },
  { title: 'ValidatePolicyRequest' },
)
