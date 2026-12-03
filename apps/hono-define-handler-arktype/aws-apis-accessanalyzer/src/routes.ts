import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const CancelPolicyGenerationResponseSchema = type({})

export type CancelPolicyGenerationResponse = typeof CancelPolicyGenerationResponseSchema.infer

export const AccessPreviewIdSchema = type('string').and(
  /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
)

export type AccessPreviewId = typeof AccessPreviewIdSchema.infer

export const CreateAccessPreviewResponseSchema = type({
  id: type(AccessPreviewIdSchema).and(
    type('unknown').describe('The unique ID for the access preview.'),
  ),
})

export type CreateAccessPreviewResponse = typeof CreateAccessPreviewResponseSchema.infer

export const EbsUserIdSchema = type('string')

export type EbsUserId = typeof EbsUserIdSchema.infer

export const EbsUserIdListSchema = type(EbsUserIdSchema).array()

export type EbsUserIdList = typeof EbsUserIdListSchema.infer

export const EbsGroupSchema = type('string')

export type EbsGroup = typeof EbsGroupSchema.infer

export const EbsGroupListSchema = type(EbsGroupSchema).array()

export type EbsGroupList = typeof EbsGroupListSchema.infer

export const EbsSnapshotDataEncryptionKeyIdSchema = type('string')

export type EbsSnapshotDataEncryptionKeyId = typeof EbsSnapshotDataEncryptionKeyIdSchema.infer

export const EbsSnapshotConfigurationSchema = type({
  'userIds?': type(EbsUserIdListSchema).and(
    type('unknown').describe(
      '<p>The IDs of the Amazon Web Services accounts that have access to the Amazon EBS volume snapshot.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>userIds</code>, then the access preview uses the existing shared <code>userIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>userIds</code>, then the access preview considers the snapshot without any <code>userIds</code>.</p> </li> <li> <p>To propose deletion of existing shared <code>accountIds</code>, you can specify an empty list for <code>userIds</code>.</p> </li> </ul>',
    ),
  ),
  'groups?': type(EbsGroupListSchema).and(
    type('unknown').describe(
      '<p>The groups that have access to the Amazon EBS volume snapshot. If the value <code>all</code> is specified, then the Amazon EBS volume snapshot is public.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>groups</code>, then the access preview uses the existing shared <code>groups</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>groups</code>, then the access preview considers the snapshot without any <code>groups</code>.</p> </li> <li> <p>To propose deletion of existing shared <code>groups</code>, you can specify an empty list for <code>groups</code>.</p> </li> </ul>',
    ),
  ),
  'kmsKeyId?': type(EbsSnapshotDataEncryptionKeyIdSchema).and(
    type('unknown').describe(
      '<p>The KMS key identifier for an encrypted Amazon EBS volume snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>kmsKeyId</code>, the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
    ),
  ),
}).describe(
  'The proposed access control configuration for an Amazon EBS volume snapshot. You can propose a configuration for a new Amazon EBS volume snapshot or an Amazon EBS volume snapshot that you own by specifying the user IDs, groups, and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifySnapshotAttribute.html">ModifySnapshotAttribute</a>.',
)

export type EbsSnapshotConfiguration = typeof EbsSnapshotConfigurationSchema.infer

export const EcrRepositoryPolicySchema = type('string')

export type EcrRepositoryPolicy = typeof EcrRepositoryPolicySchema.infer

export const EcrRepositoryConfigurationSchema = type({
  'repositoryPolicy?': type(EcrRepositoryPolicySchema).and(
    type('unknown').describe(
      'The JSON repository policy text to apply to the Amazon ECR repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Private repository policy examples</a> in the <i>Amazon ECR User Guide</i>.',
    ),
  ),
}).describe(
  '<p>The proposed access control configuration for an Amazon ECR repository. You can propose a configuration for a new Amazon ECR repository or an existing Amazon ECR repository that you own by specifying the Amazon ECR policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_Repository.html">Repository</a>.</p> <ul> <li> <p>If the configuration is for an existing Amazon ECR repository and you do not specify the Amazon ECR policy, then the access preview uses the existing Amazon ECR policy for the repository.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon ECR repository without a policy.</p> </li> <li> <p>To propose deletion of an existing Amazon ECR repository policy, you can specify an empty string for the Amazon ECR policy.</p> </li> </ul>',
)

export type EcrRepositoryConfiguration = typeof EcrRepositoryConfigurationSchema.infer

export const IamTrustPolicySchema = type('string')

export type IamTrustPolicy = typeof IamTrustPolicySchema.infer

export const IamRoleConfigurationSchema = type({
  'trustPolicy?': type(IamTrustPolicySchema).and(
    type('unknown').describe('The proposed trust policy for the IAM role.'),
  ),
}).describe(
  'The proposed access control configuration for an IAM role. You can propose a configuration for a new IAM role or an existing IAM role that you own by specifying the trust policy. If the configuration is for a new IAM role, you must specify the trust policy. If the configuration is for an existing IAM role that you own and you do not propose the trust policy, the access preview uses the existing trust policy for the role. The proposed trust policy cannot be an empty string. For more information about role trust policy limits, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a>.',
)

export type IamRoleConfiguration = typeof IamRoleConfigurationSchema.infer

export const EfsFileSystemPolicySchema = type('string')

export type EfsFileSystemPolicy = typeof EfsFileSystemPolicySchema.infer

export const EfsFileSystemConfigurationSchema = type({
  'fileSystemPolicy?': type(EfsFileSystemPolicySchema).and(
    type('unknown').describe(
      'The JSON policy definition to apply to the Amazon EFS file system. For more information on the elements that make up a file system policy, see <a href="https://docs.aws.amazon.com/efs/latest/ug/access-control-overview.html#access-control-manage-access-intro-resource-policies">Amazon EFS Resource-based policies</a>.',
    ),
  ),
}).describe(
  '<p>The proposed access control configuration for an Amazon EFS file system. You can propose a configuration for a new Amazon EFS file system or an existing Amazon EFS file system that you own by specifying the Amazon EFS policy. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/using-fs.html">Using file systems in Amazon EFS</a>.</p> <ul> <li> <p>If the configuration is for an existing Amazon EFS file system and you do not specify the Amazon EFS policy, then the access preview uses the existing Amazon EFS policy for the file system.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon EFS file system without a policy.</p> </li> <li> <p>To propose deletion of an existing Amazon EFS file system policy, you can specify an empty string for the Amazon EFS policy.</p> </li> </ul>',
)

export type EfsFileSystemConfiguration = typeof EfsFileSystemConfigurationSchema.infer

export const KmsKeyPolicySchema = type('string')

export type KmsKeyPolicy = typeof KmsKeyPolicySchema.infer

export const KmsKeyPoliciesMapSchema = type({ '[string]': KmsKeyPolicySchema })

export type KmsKeyPoliciesMap = typeof KmsKeyPoliciesMapSchema.infer

export const KmsGrantOperationSchema = type(
  "'CreateGrant' | 'Decrypt' | 'DescribeKey' | 'Encrypt' | 'GenerateDataKey' | 'GenerateDataKeyPair' | 'GenerateDataKeyPairWithoutPlaintext' | 'GenerateDataKeyWithoutPlaintext' | 'GetPublicKey' | 'ReEncryptFrom' | 'ReEncryptTo' | 'RetireGrant' | 'Sign' | 'Verify'",
)

export type KmsGrantOperation = typeof KmsGrantOperationSchema.infer

export const KmsGrantOperationsListSchema = type(KmsGrantOperationSchema).array()

export type KmsGrantOperationsList = typeof KmsGrantOperationsListSchema.infer

export const GranteePrincipalSchema = type('string')

export type GranteePrincipal = typeof GranteePrincipalSchema.infer

export const RetiringPrincipalSchema = type('string')

export type RetiringPrincipal = typeof RetiringPrincipalSchema.infer

export const KmsConstraintsValueSchema = type('string')

export type KmsConstraintsValue = typeof KmsConstraintsValueSchema.infer

export const KmsConstraintsMapSchema = type({ '[string]': KmsConstraintsValueSchema })

export type KmsConstraintsMap = typeof KmsConstraintsMapSchema.infer

export const KmsGrantConstraintsSchema = type({
  'encryptionContextEquals?': type(KmsConstraintsMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that must match the encryption context in the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operation</a> request. The grant allows the operation only when the encryption context in the request is the same as the encryption context specified in this constraint.',
    ),
  ),
  'encryptionContextSubset?': type(KmsConstraintsMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that must be included in the encryption context of the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operation</a> request. The grant allows the cryptographic operation only when the encryption context in the request includes the key-value pairs specified in this constraint, although it can include additional key-value pairs.',
    ),
  ),
}).describe(
  'Use this structure to propose allowing <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a> in the grant only when the operation request includes the specified <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">encryption context</a>. You can specify only one type of encryption context. An empty map is treated as not specified. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_GrantConstraints.html">GrantConstraints</a>.',
)

export type KmsGrantConstraints = typeof KmsGrantConstraintsSchema.infer

export const IssuingAccountSchema = type('string')

export type IssuingAccount = typeof IssuingAccountSchema.infer

export const KmsGrantConfigurationSchema = type({
  operations: type(KmsGrantOperationsListSchema).and(
    type('unknown').describe('A list of operations that the grant permits.'),
  ),
  granteePrincipal: type(GranteePrincipalSchema).and(
    type('unknown').describe(
      'The principal that is given permission to perform the operations that the grant permits.',
    ),
  ),
  'retiringPrincipal?': type(RetiringPrincipalSchema).and(
    type('unknown').describe(
      'The principal that is given permission to retire the grant by using <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_RetireGrant.html">RetireGrant</a> operation.',
    ),
  ),
  'constraints?': type(KmsGrantConstraintsSchema).and(
    type('unknown').describe(
      'Use this structure to propose allowing <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a> in the grant only when the operation request includes the specified <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">encryption context</a>.',
    ),
  ),
  issuingAccount: type(IssuingAccountSchema).and(
    type('unknown').describe(
      ' The Amazon Web Services account under which the grant was issued. The account is used to propose KMS grants issued by accounts other than the owner of the key.',
    ),
  ),
}).describe(
  'A proposed grant configuration for a KMS key. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateGrant.html">CreateGrant</a>.',
)

export type KmsGrantConfiguration = typeof KmsGrantConfigurationSchema.infer

export const KmsGrantConfigurationsListSchema = type(KmsGrantConfigurationSchema).array()

export type KmsGrantConfigurationsList = typeof KmsGrantConfigurationsListSchema.infer

export const KmsKeyConfigurationSchema = type({
  'keyPolicies?': type(KmsKeyPoliciesMapSchema).and(
    type('unknown').describe(
      'Resource policy configuration for the KMS key. The only valid value for the name of the key policy is <code>default</code>. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html#key-policy-default">Default key policy</a>.',
    ),
  ),
  'grants?': type(KmsGrantConfigurationsListSchema).and(
    type('unknown').describe(
      'A list of proposed grant configurations for the KMS key. If the proposed grant configuration is for an existing key, the access preview uses the proposed list of grant configurations in place of the existing grants. Otherwise, the access preview uses the existing grants for the key.',
    ),
  ),
}).describe(
  '<p>Proposed access control configuration for a KMS key. You can propose a configuration for a new KMS key or an existing KMS key that you own by specifying the key policy and KMS grant configuration. If the configuration is for an existing key and you do not specify the key policy, the access preview uses the existing policy for the key. If the access preview is for a new resource and you do not specify the key policy, then the access preview uses the default key policy. The proposed key policy cannot be an empty string. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html#key-policy-default">Default key policy</a>. For more information about key policy limits, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/resource-limits.html">Resource quotas</a>.</p> <p/>',
)

export type KmsKeyConfiguration = typeof KmsKeyConfigurationSchema.infer

export const RdsDbClusterSnapshotAccountIdSchema = type('string')

export type RdsDbClusterSnapshotAccountId = typeof RdsDbClusterSnapshotAccountIdSchema.infer

export const RdsDbClusterSnapshotAccountIdsListSchema = type(
  RdsDbClusterSnapshotAccountIdSchema,
).array()

export type RdsDbClusterSnapshotAccountIdsList =
  typeof RdsDbClusterSnapshotAccountIdsListSchema.infer

export const RdsDbClusterSnapshotAttributeValueSchema = type({
  'accountIds?': type(RdsDbClusterSnapshotAccountIdsListSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services account IDs that have access to the manual Amazon RDS DB cluster snapshot. If the value <code>all</code> is specified, then the Amazon RDS DB cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB cluster snapshot and you do not specify the <code>accountIds</code> in <code>RdsDbClusterSnapshotAttributeValue</code>, then the access preview uses the existing shared <code>accountIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>accountIds</code> in <code>RdsDbClusterSnapshotAttributeValue</code>, then the access preview considers the snapshot without any attributes.</p> </li> <li> <p>To propose deletion of existing shared <code>accountIds</code>, you can specify an empty list for <code>accountIds</code> in the <code>RdsDbClusterSnapshotAttributeValue</code>.</p> </li> </ul>',
    ),
  ),
}).describe('The values for a manual Amazon RDS DB cluster snapshot attribute.')

export type RdsDbClusterSnapshotAttributeValue =
  typeof RdsDbClusterSnapshotAttributeValueSchema.infer

export const RdsDbClusterSnapshotAttributesMapSchema = type({
  '[string]': RdsDbClusterSnapshotAttributeValueSchema,
})

export type RdsDbClusterSnapshotAttributesMap = typeof RdsDbClusterSnapshotAttributesMapSchema.infer

export const RdsDbClusterSnapshotKmsKeyIdSchema = type('string')

export type RdsDbClusterSnapshotKmsKeyId = typeof RdsDbClusterSnapshotKmsKeyIdSchema.infer

export const RdsDbClusterSnapshotConfigurationSchema = type({
  'attributes?': type(RdsDbClusterSnapshotAttributesMapSchema).and(
    type('unknown').describe(
      'The names and values of manual DB cluster snapshot attributes. Manual DB cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB cluster snapshot. The only valid value for <code>AttributeName</code> for the attribute map is <code>restore</code> ',
    ),
  ),
  'kmsKeyId?': type(RdsDbClusterSnapshotKmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>The KMS key identifier for an encrypted Amazon RDS DB cluster snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB cluster snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>kmsKeyId</code>, then the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
    ),
  ),
}).describe(
  'The proposed access control configuration for an Amazon RDS DB cluster snapshot. You can propose a configuration for a new Amazon RDS DB cluster snapshot or an Amazon RDS DB cluster snapshot that you own by specifying the <code>RdsDbClusterSnapshotAttributeValue</code> and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ModifyDBClusterSnapshotAttribute.html">ModifyDBClusterSnapshotAttribute</a>.',
)

export type RdsDbClusterSnapshotConfiguration = typeof RdsDbClusterSnapshotConfigurationSchema.infer

export const RdsDbSnapshotAccountIdSchema = type('string')

export type RdsDbSnapshotAccountId = typeof RdsDbSnapshotAccountIdSchema.infer

export const RdsDbSnapshotAccountIdsListSchema = type(RdsDbSnapshotAccountIdSchema).array()

export type RdsDbSnapshotAccountIdsList = typeof RdsDbSnapshotAccountIdsListSchema.infer

export const RdsDbSnapshotAttributeValueSchema = type({
  'accountIds?': type(RdsDbSnapshotAccountIdsListSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services account IDs that have access to the manual Amazon RDS DB snapshot. If the value <code>all</code> is specified, then the Amazon RDS DB snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB snapshot and you do not specify the <code>accountIds</code> in <code>RdsDbSnapshotAttributeValue</code>, then the access preview uses the existing shared <code>accountIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>accountIds</code> in <code>RdsDbSnapshotAttributeValue</code>, then the access preview considers the snapshot without any attributes.</p> </li> <li> <p>To propose deletion of an existing shared <code>accountIds</code>, you can specify an empty list for <code>accountIds</code> in the <code>RdsDbSnapshotAttributeValue</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  'The name and values of a manual Amazon RDS DB snapshot attribute. Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot.',
)

export type RdsDbSnapshotAttributeValue = typeof RdsDbSnapshotAttributeValueSchema.infer

export const RdsDbSnapshotAttributesMapSchema = type({
  '[string]': RdsDbSnapshotAttributeValueSchema,
})

export type RdsDbSnapshotAttributesMap = typeof RdsDbSnapshotAttributesMapSchema.infer

export const RdsDbSnapshotKmsKeyIdSchema = type('string')

export type RdsDbSnapshotKmsKeyId = typeof RdsDbSnapshotKmsKeyIdSchema.infer

export const RdsDbSnapshotConfigurationSchema = type({
  'attributes?': type(RdsDbSnapshotAttributesMapSchema).and(
    type('unknown').describe(
      'The names and values of manual DB snapshot attributes. Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot. The only valid value for <code>attributeName</code> for the attribute map is restore.',
    ),
  ),
  'kmsKeyId?': type(RdsDbSnapshotKmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>The KMS key identifier for an encrypted Amazon RDS DB snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>kmsKeyId</code>, then the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
    ),
  ),
}).describe(
  'The proposed access control configuration for an Amazon RDS DB snapshot. You can propose a configuration for a new Amazon RDS DB snapshot or an Amazon RDS DB snapshot that you own by specifying the <code>RdsDbSnapshotAttributeValue</code> and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ModifyDBSnapshotAttribute.html">ModifyDBSnapshotAttribute</a>.',
)

export type RdsDbSnapshotConfiguration = typeof RdsDbSnapshotConfigurationSchema.infer

export const SecretsManagerSecretKmsIdSchema = type('string')

export type SecretsManagerSecretKmsId = typeof SecretsManagerSecretKmsIdSchema.infer

export const SecretsManagerSecretPolicySchema = type('string')

export type SecretsManagerSecretPolicy = typeof SecretsManagerSecretPolicySchema.infer

export const SecretsManagerSecretConfigurationSchema = type({
  'kmsKeyId?': type(SecretsManagerSecretKmsIdSchema).and(
    type('unknown').describe('The proposed ARN, key ID, or alias of the KMS key.'),
  ),
  'secretPolicy?': type(SecretsManagerSecretPolicySchema).and(
    type('unknown').describe(
      'The proposed resource policy defining who can access or manage the secret.',
    ),
  ),
}).describe(
  '<p>The configuration for a Secrets Manager secret. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_CreateSecret.html">CreateSecret</a>.</p> <p>You can propose a configuration for a new secret or an existing secret that you own by specifying the secret policy and optional KMS encryption key. If the configuration is for an existing secret and you do not specify the secret policy, the access preview uses the existing policy for the secret. If the access preview is for a new resource and you do not specify the policy, the access preview assumes a secret without a policy. To propose deletion of an existing policy, you can specify an empty string. If the proposed configuration is for a new secret and you do not specify the KMS key ID, the access preview uses the Amazon Web Services managed key <code>aws/secretsmanager</code>. If you specify an empty string for the KMS key ID, the access preview uses the Amazon Web Services managed key of the Amazon Web Services account. For more information about secret policy limits, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_limits.html">Quotas for Secrets Manager.</a>.</p>',
)

export type SecretsManagerSecretConfiguration = typeof SecretsManagerSecretConfigurationSchema.infer

export const S3BucketPolicySchema = type('string')

export type S3BucketPolicy = typeof S3BucketPolicySchema.infer

export const AclPermissionSchema = type(
  "'READ' | 'WRITE' | 'READ_ACP' | 'WRITE_ACP' | 'FULL_CONTROL'",
)

export type AclPermission = typeof AclPermissionSchema.infer

export const AclCanonicalIdSchema = type('string')

export type AclCanonicalId = typeof AclCanonicalIdSchema.infer

export const AclUriSchema = type('string')

export type AclUri = typeof AclUriSchema.infer

export const AclGranteeSchema = type({
  'id?': type(AclCanonicalIdSchema).and(
    type('unknown').describe(
      'The value specified is the canonical user ID of an Amazon Web Services account.',
    ),
  ),
  'uri?': type(AclUriSchema).and(
    type('unknown').describe('Used for granting permissions to a predefined group.'),
  ),
}).describe(
  'You specify each grantee as a type-value pair using one of these types. You can specify only one type of grantee. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketAcl.html">PutBucketAcl</a>.',
)

export type AclGrantee = typeof AclGranteeSchema.infer

export const S3BucketAclGrantConfigurationSchema = type({
  permission: type(AclPermissionSchema).and(
    type('unknown').describe('The permissions being granted.'),
  ),
  grantee: type(AclGranteeSchema).and(
    type('unknown').describe('The grantee to whom you’re assigning access rights.'),
  ),
}).describe(
  'A proposed access control list grant configuration for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#setting-acls">How to Specify an ACL</a>.',
)

export type S3BucketAclGrantConfiguration = typeof S3BucketAclGrantConfigurationSchema.infer

export const S3BucketAclGrantConfigurationsListSchema = type(
  S3BucketAclGrantConfigurationSchema,
).array()

export type S3BucketAclGrantConfigurationsList =
  typeof S3BucketAclGrantConfigurationsListSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const S3PublicAccessBlockConfigurationSchema = type({
  ignorePublicAcls: type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this bucket. ',
    ),
  ),
  restrictPublicBuckets: type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies whether Amazon S3 should restrict public bucket policies for this bucket. ',
    ),
  ),
}).describe(
  'The <code>PublicAccessBlock</code> configuration to apply to this Amazon S3 bucket. If the proposed configuration is for an existing Amazon S3 bucket and the configuration is not specified, the access preview uses the existing setting. If the proposed configuration is for a new bucket and the configuration is not specified, the access preview uses <code>false</code>. If the proposed configuration is for a new access point or multi-region access point and the access point BPA configuration is not specified, the access preview uses <code>true</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-publicaccessblockconfiguration.html">PublicAccessBlockConfiguration</a>. ',
)

export type S3PublicAccessBlockConfiguration = typeof S3PublicAccessBlockConfigurationSchema.infer

export const AccessPointPolicySchema = type('string')

export type AccessPointPolicy = typeof AccessPointPolicySchema.infer

export const VpcIdSchema = type('string').and(/vpc-([0-9a-f]){8}(([0-9a-f]){9})?/)

export type VpcId = typeof VpcIdSchema.infer

export const VpcConfigurationSchema = type({
  vpcId: type(VpcIdSchema).and(
    type('unknown').describe(
      ' If this field is specified, this access point will only allow connections from the specified VPC ID. ',
    ),
  ),
}).describe(
  'The proposed virtual private cloud (VPC) configuration for the Amazon S3 access point. VPC configuration does not apply to multi-region access points. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_VpcConfiguration.html">VpcConfiguration</a>. ',
)

export type VpcConfiguration = typeof VpcConfigurationSchema.infer

export const InternetConfigurationSchema = type({}).describe(
  'This configuration sets the network origin for the Amazon S3 access point or multi-region access point to <code>Internet</code>.',
)

export type InternetConfiguration = typeof InternetConfigurationSchema.infer

export const NetworkOriginConfigurationSchema = type({
  'vpcConfiguration?': VpcConfigurationSchema,
  'internetConfiguration?': type(InternetConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for the Amazon S3 access point or multi-region access point with an <code>Internet</code> origin.',
    ),
  ),
}).describe(
  'The proposed <code>InternetConfiguration</code> or <code>VpcConfiguration</code> to apply to the Amazon S3 access point. <code>VpcConfiguration</code> does not apply to multi-region access points. You can make the access point accessible from the internet, or you can specify that all requests made through that access point must originate from a specific virtual private cloud (VPC). You can specify only one type of network configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/creating-access-points.html">Creating access points</a>.',
)

export type NetworkOriginConfiguration = typeof NetworkOriginConfigurationSchema.infer

export const S3AccessPointConfigurationSchema = type({
  'accessPointPolicy?': type(AccessPointPolicySchema).and(
    type('unknown').describe('The access point or multi-region access point policy.'),
  ),
  'publicAccessBlock?': type(S3PublicAccessBlockConfigurationSchema).and(
    type('unknown').describe(
      'The proposed <code>S3PublicAccessBlock</code> configuration to apply to this Amazon S3 access point or multi-region access point.',
    ),
  ),
  'networkOrigin?': type(NetworkOriginConfigurationSchema).and(
    type('unknown').describe(
      'The proposed <code>Internet</code> and <code>VpcConfiguration</code> to apply to this Amazon S3 access point. <code>VpcConfiguration</code> does not apply to multi-region access points. If the access preview is for a new resource and neither is specified, the access preview uses <code>Internet</code> for the network origin. If the access preview is for an existing resource and neither is specified, the access preview uses the exiting network origin.',
    ),
  ),
}).describe(
  'The configuration for an Amazon S3 access point or multi-region access point for the bucket. You can propose up to 10 access points or multi-region access points per bucket. If the proposed Amazon S3 access point configuration is for an existing bucket, the access preview uses the proposed access point configuration in place of the existing access points. To propose an access point without a policy, you can provide an empty string as the access point policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/creating-access-points.html">Creating access points</a>. For more information about access point policy limits, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-points-restrictions-limitations.html">Access points restrictions and limitations</a>.',
)

export type S3AccessPointConfiguration = typeof S3AccessPointConfigurationSchema.infer

export const S3AccessPointConfigurationsMapSchema = type({
  '[string]': S3AccessPointConfigurationSchema,
})

export type S3AccessPointConfigurationsMap = typeof S3AccessPointConfigurationsMapSchema.infer

export const S3BucketConfigurationSchema = type({
  'bucketPolicy?': type(S3BucketPolicySchema).and(
    type('unknown').describe('The proposed bucket policy for the Amazon S3 bucket.'),
  ),
  'bucketAclGrants?': type(S3BucketAclGrantConfigurationsListSchema).and(
    type('unknown').describe(
      'The proposed list of ACL grants for the Amazon S3 bucket. You can propose up to 100 ACL grants per bucket. If the proposed grant configuration is for an existing bucket, the access preview uses the proposed list of grant configurations in place of the existing grants. Otherwise, the access preview uses the existing grants for the bucket.',
    ),
  ),
  'bucketPublicAccessBlock?': type(S3PublicAccessBlockConfigurationSchema).and(
    type('unknown').describe(
      'The proposed block public access configuration for the Amazon S3 bucket.',
    ),
  ),
  'accessPoints?': type(S3AccessPointConfigurationsMapSchema).and(
    type('unknown').describe(
      'The configuration of Amazon S3 access points or multi-region access points for the bucket. You can propose up to 10 new access points per bucket.',
    ),
  ),
}).describe(
  'Proposed access control configuration for an Amazon S3 bucket. You can propose a configuration for a new Amazon S3 bucket or an existing Amazon S3 bucket that you own by specifying the Amazon S3 bucket policy, bucket ACLs, bucket BPA settings, Amazon S3 access points, and multi-region access points attached to the bucket. If the configuration is for an existing Amazon S3 bucket and you do not specify the Amazon S3 bucket policy, the access preview uses the existing policy attached to the bucket. If the access preview is for a new resource and you do not specify the Amazon S3 bucket policy, the access preview assumes a bucket without a policy. To propose deletion of an existing bucket policy, you can specify an empty string. For more information about bucket policy limits, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/example-bucket-policies.html">Bucket Policy Examples</a>.',
)

export type S3BucketConfiguration = typeof S3BucketConfigurationSchema.infer

export const SnsTopicPolicySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 30720 || ctx.mustBe('at most 30720 characters'))

export type SnsTopicPolicy = typeof SnsTopicPolicySchema.infer

export const SnsTopicConfigurationSchema = type({
  'topicPolicy?': type(SnsTopicPolicySchema).and(
    type('unknown').describe(
      'The JSON policy text that defines who can access an Amazon SNS topic. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-access-policy-use-cases.html">Example cases for Amazon SNS access control</a> in the <i>Amazon SNS Developer Guide</i>.',
    ),
  ),
}).describe(
  'The proposed access control configuration for an Amazon SNS topic. You can propose a configuration for a new Amazon SNS topic or an existing Amazon SNS topic that you own by specifying the policy. If the configuration is for an existing Amazon SNS topic and you do not specify the Amazon SNS policy, then the access preview uses the existing Amazon SNS policy for the topic. If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon SNS topic without a policy. To propose deletion of an existing Amazon SNS topic policy, you can specify an empty string for the Amazon SNS policy. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Topic.html">Topic</a>.',
)

export type SnsTopicConfiguration = typeof SnsTopicConfigurationSchema.infer

export const SqsQueuePolicySchema = type('string')

export type SqsQueuePolicy = typeof SqsQueuePolicySchema.infer

export const SqsQueueConfigurationSchema = type({
  'queuePolicy?': type(SqsQueuePolicySchema).and(
    type('unknown').describe(' The proposed resource policy for the Amazon SQS queue. '),
  ),
}).describe(
  'The proposed access control configuration for an Amazon SQS queue. You can propose a configuration for a new Amazon SQS queue or an existing Amazon SQS queue that you own by specifying the Amazon SQS policy. If the configuration is for an existing Amazon SQS queue and you do not specify the Amazon SQS policy, the access preview uses the existing Amazon SQS policy for the queue. If the access preview is for a new resource and you do not specify the policy, the access preview assumes an Amazon SQS queue without a policy. To propose deletion of an existing Amazon SQS queue policy, you can specify an empty string for the Amazon SQS policy. For more information about Amazon SQS policy limits, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-policies.html">Quotas related to policies</a>.',
)

export type SqsQueueConfiguration = typeof SqsQueueConfigurationSchema.infer

export const ConfigurationSchema = type({
  'ebsSnapshot?': type(EbsSnapshotConfigurationSchema).and(
    type('unknown').describe(
      'The access control configuration is for an Amazon EBS volume snapshot.',
    ),
  ),
  'ecrRepository?': type(EcrRepositoryConfigurationSchema).and(
    type('unknown').describe('The access control configuration is for an Amazon ECR repository.'),
  ),
  'iamRole?': type(IamRoleConfigurationSchema).and(
    type('unknown').describe('The access control configuration is for an IAM role. '),
  ),
  'efsFileSystem?': type(EfsFileSystemConfigurationSchema).and(
    type('unknown').describe('The access control configuration is for an Amazon EFS file system.'),
  ),
  'kmsKey?': type(KmsKeyConfigurationSchema).and(
    type('unknown').describe('The access control configuration is for a KMS key. '),
  ),
  'rdsDbClusterSnapshot?': type(RdsDbClusterSnapshotConfigurationSchema).and(
    type('unknown').describe(
      'The access control configuration is for an Amazon RDS DB cluster snapshot.',
    ),
  ),
  'rdsDbSnapshot?': type(RdsDbSnapshotConfigurationSchema).and(
    type('unknown').describe('The access control configuration is for an Amazon RDS DB snapshot.'),
  ),
  'secretsManagerSecret?': type(SecretsManagerSecretConfigurationSchema).and(
    type('unknown').describe('The access control configuration is for a Secrets Manager secret.'),
  ),
  's3Bucket?': type(S3BucketConfigurationSchema).and(
    type('unknown').describe('The access control configuration is for an Amazon S3 Bucket. '),
  ),
  'snsTopic?': type(SnsTopicConfigurationSchema).and(
    type('unknown').describe('The access control configuration is for an Amazon SNS topic'),
  ),
  'sqsQueue?': type(SqsQueueConfigurationSchema).and(
    type('unknown').describe('The access control configuration is for an Amazon SQS queue. '),
  ),
}).describe(
  'Access control configuration structures for your resource. You specify the configuration as a type-value pair. You can specify only one type of access control configuration.',
)

export type Configuration = typeof ConfigurationSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const AnalyzerArnSchema = type('string').and(
  /[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/,
)

export type AnalyzerArn = typeof AnalyzerArnSchema.infer

export const CreateAnalyzerResponseSchema = type({
  'arn?': type(AnalyzerArnSchema).and(
    type('unknown').describe('The ARN of the analyzer that was created by the request.'),
  ),
}).describe('The response to the request to create an analyzer.')

export type CreateAnalyzerResponse = typeof CreateAnalyzerResponseSchema.infer

export const NameSchema = type('string')
  .and(/[A-Za-z][A-Za-z0-9_.-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Name = typeof NameSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ValueListSchema = type(type(StringSchema).array()).and(type('1 <= unknown[] <= 20'))

export type ValueList = typeof ValueListSchema.infer

export const CriterionSchema = type({
  'eq?': type(ValueListSchema).and(
    type('unknown').describe(
      'An "equals" operator to match for the filter used to create the rule.',
    ),
  ),
  'neq?': type(ValueListSchema).and(
    type('unknown').describe(
      'A "not equals" operator to match for the filter used to create the rule.',
    ),
  ),
  'contains?': type(ValueListSchema).and(
    type('unknown').describe(
      'A "contains" operator to match for the filter used to create the rule.',
    ),
  ),
  'exists?': type(BooleanSchema).and(
    type('unknown').describe(
      'An "exists" operator to match for the filter used to create the rule. ',
    ),
  ),
}).describe(
  'The criteria to use in the filter that defines the archive rule. For more information on available filter keys, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a>.',
)

export type Criterion = typeof CriterionSchema.infer

export const FilterCriteriaMapSchema = type({ '[string]': CriterionSchema })

export type FilterCriteriaMap = typeof FilterCriteriaMapSchema.infer

export const InlineArchiveRuleSchema = type({
  ruleName: type(NameSchema).and(type('unknown').describe('The name of the rule.')),
  filter: type(FilterCriteriaMapSchema).and(
    type('unknown').describe('The condition and values for a criterion.'),
  ),
}).describe(
  'An criterion statement in an archive rule. Each archive rule may have multiple criteria.',
)

export type InlineArchiveRule = typeof InlineArchiveRuleSchema.infer

export const ConfigurationsMapSchema = type({ '[string]': ConfigurationSchema })

export type ConfigurationsMap = typeof ConfigurationsMapSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const AccessPreviewStatusSchema = type("'COMPLETED' | 'CREATING' | 'FAILED'")

export type AccessPreviewStatus = typeof AccessPreviewStatusSchema.infer

export const AccessPreviewStatusReasonCodeSchema = type(
  "'INTERNAL_ERROR' | 'INVALID_CONFIGURATION'",
)

export type AccessPreviewStatusReasonCode = typeof AccessPreviewStatusReasonCodeSchema.infer

export const AccessPreviewStatusReasonSchema = type({
  code: type(AccessPreviewStatusReasonCodeSchema).and(
    type('unknown').describe('The reason code for the current status of the access preview.'),
  ),
}).describe(
  'Provides more details about the current status of the access preview. For example, if the creation of the access preview fails, a <code>Failed</code> status is returned. This failure can be due to an internal issue with the analysis or due to an invalid proposed resource configuration.',
)

export type AccessPreviewStatusReason = typeof AccessPreviewStatusReasonSchema.infer

export const AccessPreviewSchema = type({
  id: type(AccessPreviewIdSchema).and(
    type('unknown').describe('The unique ID for the access preview.'),
  ),
  analyzerArn: type(AnalyzerArnSchema).and(
    type('unknown').describe('The ARN of the analyzer used to generate the access preview.'),
  ),
  configurations: type(ConfigurationsMapSchema).and(
    type('unknown').describe('A map of resource ARNs for the proposed resource configuration.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the access preview was created.'),
  ),
  status: type(AccessPreviewStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the access preview.</p> <ul> <li> <p> <code>Creating</code> - The access preview creation is in progress.</p> </li> <li> <p> <code>Completed</code> - The access preview is complete. You can preview findings for external access to the resource.</p> </li> <li> <p> <code>Failed</code> - The access preview creation has failed.</p> </li> </ul>',
    ),
  ),
  'statusReason?': type(AccessPreviewStatusReasonSchema).and(
    type('unknown').describe(
      '<p>Provides more details about the current status of the access preview.</p> <p>For example, if the creation of the access preview fails, a <code>Failed</code> status is returned. This failure can be due to an internal issue with the analysis or due to an invalid resource configuration.</p>',
    ),
  ),
}).describe('Contains information about an access preview.')

export type AccessPreview = typeof AccessPreviewSchema.infer

export const GetAccessPreviewResponseSchema = type({
  accessPreview: type(AccessPreviewSchema).and(
    type('unknown').describe('An object that contains information about the access preview.'),
  ),
})

export type GetAccessPreviewResponse = typeof GetAccessPreviewResponseSchema.infer

export const ResourceArnSchema = type('string').and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)

export type ResourceArn = typeof ResourceArnSchema.infer

export const ResourceTypeSchema = type(
  "'AWS::S3::Bucket' | 'AWS::IAM::Role' | 'AWS::SQS::Queue' | 'AWS::Lambda::Function' | 'AWS::Lambda::LayerVersion' | 'AWS::KMS::Key' | 'AWS::SecretsManager::Secret' | 'AWS::EFS::FileSystem' | 'AWS::EC2::Snapshot' | 'AWS::ECR::Repository' | 'AWS::RDS::DBSnapshot' | 'AWS::RDS::DBClusterSnapshot' | 'AWS::SNS::Topic'",
)

export type ResourceType = typeof ResourceTypeSchema.infer

export const ActionListSchema = type(StringSchema).array()

export type ActionList = typeof ActionListSchema.infer

export const SharedViaListSchema = type(StringSchema).array()

export type SharedViaList = typeof SharedViaListSchema.infer

export const FindingStatusSchema = type("'ACTIVE' | 'ARCHIVED' | 'RESOLVED'")

export type FindingStatus = typeof FindingStatusSchema.infer

export const AnalyzedResourceSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The ARN of the resource that was analyzed.'),
  ),
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the resource that was analyzed.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the finding was created.'),
  ),
  analyzedAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the resource was analyzed.'),
  ),
  updatedAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the finding was updated.'),
  ),
  isPublic: type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the policy that generated the finding grants public access to the resource.',
    ),
  ),
  'actions?': type(ActionListSchema).and(
    type('unknown').describe(
      'The actions that an external principal is granted permission to use by the policy that generated the finding.',
    ),
  ),
  'sharedVia?': type(SharedViaListSchema).and(
    type('unknown').describe(
      'Indicates how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
    ),
  ),
  'status?': type(FindingStatusSchema).and(
    type('unknown').describe(
      'The current status of the finding generated from the analyzed resource.',
    ),
  ),
  resourceOwnerAccount: type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that owns the resource.'),
  ),
  'error?': type(StringSchema).and(type('unknown').describe('An error message.')),
}).describe('Contains details about the analyzed resource.')

export type AnalyzedResource = typeof AnalyzedResourceSchema.infer

export const GetAnalyzedResourceResponseSchema = type({
  'resource?': type(AnalyzedResourceSchema).and(
    type('unknown').describe(
      'An <code>AnalyzedResource</code> object that contains information that IAM Access Analyzer found when it analyzed the resource.',
    ),
  ),
}).describe('The response to the request.')

export type GetAnalyzedResourceResponse = typeof GetAnalyzedResourceResponseSchema.infer

export const TypeSchema = type("'ACCOUNT' | 'ORGANIZATION'")

export type Type = typeof TypeSchema.infer

export const TagsMapSchema = type({ '[string]': StringSchema })

export type TagsMap = typeof TagsMapSchema.infer

export const AnalyzerStatusSchema = type("'ACTIVE' | 'CREATING' | 'DISABLED' | 'FAILED'")

export type AnalyzerStatus = typeof AnalyzerStatusSchema.infer

export const ReasonCodeSchema = type(
  "'AWS_SERVICE_ACCESS_DISABLED' | 'DELEGATED_ADMINISTRATOR_DEREGISTERED' | 'ORGANIZATION_DELETED' | 'SERVICE_LINKED_ROLE_CREATION_FAILED'",
)

export type ReasonCode = typeof ReasonCodeSchema.infer

export const StatusReasonSchema = type({
  code: type(ReasonCodeSchema).and(
    type('unknown').describe('The reason code for the current status of the analyzer.'),
  ),
}).describe(
  'Provides more details about the current status of the analyzer. For example, if the creation for the analyzer fails, a <code>Failed</code> status is returned. For an analyzer with organization as the type, this failure can be due to an issue with creating the service-linked roles required in the member accounts of the Amazon Web Services organization.',
)

export type StatusReason = typeof StatusReasonSchema.infer

export const AnalyzerSummarySchema = type({
  arn: type(AnalyzerArnSchema).and(type('unknown').describe('The ARN of the analyzer.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the analyzer.')),
  type: type(TypeSchema).and(
    type('unknown').describe(
      'The type of analyzer, which corresponds to the zone of trust chosen for the analyzer.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('A timestamp for the time at which the analyzer was created.'),
  ),
  'lastResourceAnalyzed?': type(StringSchema).and(
    type('unknown').describe('The resource that was most recently analyzed by the analyzer.'),
  ),
  'lastResourceAnalyzedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the most recently analyzed resource was analyzed.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('The tags added to the analyzer.')),
  status: type(AnalyzerStatusSchema).and(
    type('unknown').describe(
      'The status of the analyzer. An <code>Active</code> analyzer successfully monitors supported resources and generates new findings. The analyzer is <code>Disabled</code> when a user action, such as removing trusted access for Identity and Access Management Access Analyzer from Organizations, causes the analyzer to stop generating new findings. The status is <code>Creating</code> when the analyzer creation is in progress and <code>Failed</code> when the analyzer creation has failed. ',
    ),
  ),
  'statusReason?': type(StatusReasonSchema).and(
    type('unknown').describe(
      'The <code>statusReason</code> provides more details about the current status of the analyzer. For example, if the creation for the analyzer fails, a <code>Failed</code> status is returned. For an analyzer with organization as the type, this failure can be due to an issue with creating the service-linked roles required in the member accounts of the Amazon Web Services organization.',
    ),
  ),
}).describe('Contains information about the analyzer.')

export type AnalyzerSummary = typeof AnalyzerSummarySchema.infer

export const GetAnalyzerResponseSchema = type({
  analyzer: type(AnalyzerSummarySchema).and(
    type('unknown').describe(
      'An <code>AnalyzerSummary</code> object that contains information about the analyzer.',
    ),
  ),
}).describe('The response to the request.')

export type GetAnalyzerResponse = typeof GetAnalyzerResponseSchema.infer

export const ArchiveRuleSummarySchema = type({
  ruleName: type(NameSchema).and(type('unknown').describe('The name of the archive rule.')),
  filter: type(FilterCriteriaMapSchema).and(
    type('unknown').describe('A filter used to define the archive rule.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the archive rule was created.'),
  ),
  updatedAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the archive rule was last updated.'),
  ),
}).describe('Contains information about an archive rule.')

export type ArchiveRuleSummary = typeof ArchiveRuleSummarySchema.infer

export const GetArchiveRuleResponseSchema = type({
  archiveRule: ArchiveRuleSummarySchema,
}).describe('The response to the request.')

export type GetArchiveRuleResponse = typeof GetArchiveRuleResponseSchema.infer

export const FindingIdSchema = type('string')

export type FindingId = typeof FindingIdSchema.infer

export const PrincipalMapSchema = type({ '[string]': StringSchema })

export type PrincipalMap = typeof PrincipalMapSchema.infer

export const ConditionKeyMapSchema = type({ '[string]': StringSchema })

export type ConditionKeyMap = typeof ConditionKeyMapSchema.infer

export const FindingSourceTypeSchema = type(
  "'POLICY' | 'BUCKET_ACL' | 'S3_ACCESS_POINT' | 'S3_ACCESS_POINT_ACCOUNT'",
)

export type FindingSourceType = typeof FindingSourceTypeSchema.infer

export const FindingSourceDetailSchema = type({
  'accessPointArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the access point that generated the finding. The ARN format depends on whether the ARN represents an access point or a multi-region access point.',
    ),
  ),
  'accessPointAccount?': type(StringSchema).and(
    type('unknown').describe(
      'The account of the cross-account access point that generated the finding.',
    ),
  ),
}).describe(
  'Includes details about how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
)

export type FindingSourceDetail = typeof FindingSourceDetailSchema.infer

export const FindingSourceSchema = type({
  type: type(FindingSourceTypeSchema).and(
    type('unknown').describe('Indicates the type of access that generated the finding.'),
  ),
  'detail?': type(FindingSourceDetailSchema).and(
    type('unknown').describe(
      'Includes details about how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
    ),
  ),
}).describe(
  'The source of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
)

export type FindingSource = typeof FindingSourceSchema.infer

export const FindingSourceListSchema = type(FindingSourceSchema).array()

export type FindingSourceList = typeof FindingSourceListSchema.infer

export const FindingSchema = type({
  id: type(FindingIdSchema).and(type('unknown').describe('The ID of the finding.')),
  'principal?': type(PrincipalMapSchema).and(
    type('unknown').describe(
      'The external principal that access to a resource within the zone of trust.',
    ),
  ),
  'action?': type(ActionListSchema).and(
    type('unknown').describe(
      'The action in the analyzed policy statement that an external principal has permission to use.',
    ),
  ),
  'resource?': type(StringSchema).and(
    type('unknown').describe('The resource that an external principal has access to.'),
  ),
  'isPublic?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the policy that generated the finding allows public access to the resource.',
    ),
  ),
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the resource identified in the finding.'),
  ),
  condition: type(ConditionKeyMapSchema).and(
    type('unknown').describe(
      'The condition in the analyzed policy statement that resulted in a finding.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the finding was generated.'),
  ),
  analyzedAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the resource was analyzed.'),
  ),
  updatedAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the finding was updated.'),
  ),
  status: type(FindingStatusSchema).and(
    type('unknown').describe('The current status of the finding.'),
  ),
  resourceOwnerAccount: type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that owns the resource.'),
  ),
  'error?': type(StringSchema).and(type('unknown').describe('An error.')),
  'sources?': type(FindingSourceListSchema).and(
    type('unknown').describe(
      'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
    ),
  ),
}).describe('Contains information about a finding.')

export type Finding = typeof FindingSchema.infer

export const GetFindingResponseSchema = type({
  'finding?': type(FindingSchema).and(
    type('unknown').describe('A <code>finding</code> object that contains finding details.'),
  ),
}).describe('The response to the request.')

export type GetFindingResponse = typeof GetFindingResponseSchema.infer

export const JobIdSchema = type('string')

export type JobId = typeof JobIdSchema.infer

export const JobStatusSchema = type("'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'CANCELED'")

export type JobStatus = typeof JobStatusSchema.infer

export const JobErrorCodeSchema = type(
  "'AUTHORIZATION_ERROR' | 'RESOURCE_NOT_FOUND_ERROR' | 'SERVICE_QUOTA_EXCEEDED_ERROR' | 'SERVICE_ERROR'",
)

export type JobErrorCode = typeof JobErrorCodeSchema.infer

export const JobErrorSchema = type({
  code: type(JobErrorCodeSchema).and(type('unknown').describe('The job error code.')),
  message: type(StringSchema).and(
    type('unknown').describe(
      'Specific information about the error. For example, which service quota was exceeded or which resource was not found.',
    ),
  ),
}).describe('Contains the details about the policy generation error.')

export type JobError = typeof JobErrorSchema.infer

export const JobDetailsSchema = type({
  jobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
    ),
  ),
  status: type(JobStatusSchema).and(type('unknown').describe('The status of the job request.')),
  startedOn: type(TimestampSchema).and(
    type('unknown').describe('A timestamp of when the job was started.'),
  ),
  'completedOn?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of when the job was completed.'),
  ),
  'jobError?': type(JobErrorSchema).and(
    type('unknown').describe('The job error for the policy generation request.'),
  ),
}).describe('Contains details about the policy generation request.')

export type JobDetails = typeof JobDetailsSchema.infer

export const GeneratedPolicySchema = type({
  policy: type(StringSchema).and(
    type('unknown').describe(
      'The text to use as the content for the new policy. The policy is created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreatePolicy.html">CreatePolicy</a> action.',
    ),
  ),
}).describe('Contains the text for the generated policy.')

export type GeneratedPolicy = typeof GeneratedPolicySchema.infer

export const GeneratedPolicyListSchema = type(GeneratedPolicySchema).array()

export type GeneratedPolicyList = typeof GeneratedPolicyListSchema.infer

export const GeneratedPolicyResultSchema = type({
  properties: type('unknown').describe(
    'A <code>GeneratedPolicyProperties</code> object that contains properties of the generated policy.',
  ),
  'generatedPolicies?': type(GeneratedPolicyListSchema).and(
    type('unknown').describe(
      'The text to use as the content for the new policy. The policy is created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreatePolicy.html">CreatePolicy</a> action.',
    ),
  ),
}).describe('Contains the text for the generated policy and its details.')

export type GeneratedPolicyResult = typeof GeneratedPolicyResultSchema.infer

export const GetGeneratedPolicyResponseSchema = type({
  jobDetails: type(JobDetailsSchema).and(
    type('unknown').describe(
      'A <code>GeneratedPolicyDetails</code> object that contains details about the generated policy.',
    ),
  ),
  generatedPolicyResult: type(GeneratedPolicyResultSchema).and(
    type('unknown').describe(
      'A <code>GeneratedPolicyResult</code> object that contains the generated policies and associated details.',
    ),
  ),
})

export type GetGeneratedPolicyResponse = typeof GetGeneratedPolicyResponseSchema.infer

export const AccessPreviewFindingIdSchema = type('string')

export type AccessPreviewFindingId = typeof AccessPreviewFindingIdSchema.infer

export const FindingChangeTypeSchema = type("'CHANGED' | 'NEW' | 'UNCHANGED'")

export type FindingChangeType = typeof FindingChangeTypeSchema.infer

export const AccessPreviewFindingSchema = type({
  id: type(AccessPreviewFindingIdSchema).and(
    type('unknown').describe(
      'The ID of the access preview finding. This ID uniquely identifies the element in the list of access preview findings and is not related to the finding ID in Access Analyzer.',
    ),
  ),
  'existingFindingId?': type(FindingIdSchema).and(
    type('unknown').describe(
      'The existing ID of the finding in IAM Access Analyzer, provided only for existing findings.',
    ),
  ),
  'existingFindingStatus?': type(FindingStatusSchema).and(
    type('unknown').describe(
      'The existing status of the finding, provided only for existing findings.',
    ),
  ),
  'principal?': type(PrincipalMapSchema).and(
    type('unknown').describe(
      'The external principal that has access to a resource within the zone of trust.',
    ),
  ),
  'action?': type(ActionListSchema).and(
    type('unknown').describe(
      'The action in the analyzed policy statement that an external principal has permission to perform.',
    ),
  ),
  'condition?': type(ConditionKeyMapSchema).and(
    type('unknown').describe(
      'The condition in the analyzed policy statement that resulted in a finding.',
    ),
  ),
  'resource?': type(StringSchema).and(
    type('unknown').describe(
      'The resource that an external principal has access to. This is the resource associated with the access preview.',
    ),
  ),
  'isPublic?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the policy that generated the finding allows public access to the resource.',
    ),
  ),
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the resource that can be accessed in the finding.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the access preview finding was created.'),
  ),
  changeType: type(FindingChangeTypeSchema).and(
    type('unknown').describe(
      '<p>Provides context on how the access preview finding compares to existing access identified in IAM Access Analyzer.</p> <ul> <li> <p> <code>New</code> - The finding is for newly-introduced access.</p> </li> <li> <p> <code>Unchanged</code> - The preview finding is an existing finding that would remain unchanged.</p> </li> <li> <p> <code>Changed</code> - The preview finding is an existing finding with a change in status.</p> </li> </ul> <p>For example, a <code>Changed</code> finding with preview status <code>Resolved</code> and existing status <code>Active</code> indicates the existing <code>Active</code> finding would become <code>Resolved</code> as a result of the proposed permissions change.</p>',
    ),
  ),
  status: type(FindingStatusSchema).and(
    type('unknown').describe(
      'The preview status of the finding. This is what the status of the finding would be after permissions deployment. For example, a <code>Changed</code> finding with preview status <code>Resolved</code> and existing status <code>Active</code> indicates the existing <code>Active</code> finding would become <code>Resolved</code> as a result of the proposed permissions change.',
    ),
  ),
  resourceOwnerAccount: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
    ),
  ),
  'error?': type(StringSchema).and(type('unknown').describe('An error.')),
  'sources?': type(FindingSourceListSchema).and(
    type('unknown').describe(
      'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
    ),
  ),
}).describe('An access preview finding generated by the access preview.')

export type AccessPreviewFinding = typeof AccessPreviewFindingSchema.infer

export const AccessPreviewFindingsListSchema = type(AccessPreviewFindingSchema).array()

export type AccessPreviewFindingsList = typeof AccessPreviewFindingsListSchema.infer

export const TokenSchema = type('string')

export type Token = typeof TokenSchema.infer

export const ListAccessPreviewFindingsResponseSchema = type({
  findings: type(AccessPreviewFindingsListSchema).and(
    type('unknown').describe(
      'A list of access preview findings that match the specified filter criteria.',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
})

export type ListAccessPreviewFindingsResponse = typeof ListAccessPreviewFindingsResponseSchema.infer

export const AccessPreviewSummarySchema = type({
  id: type(AccessPreviewIdSchema).and(
    type('unknown').describe('The unique ID for the access preview.'),
  ),
  analyzerArn: type(AnalyzerArnSchema).and(
    type('unknown').describe('The ARN of the analyzer used to generate the access preview.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the access preview was created.'),
  ),
  status: type(AccessPreviewStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the access preview.</p> <ul> <li> <p> <code>Creating</code> - The access preview creation is in progress.</p> </li> <li> <p> <code>Completed</code> - The access preview is complete and previews the findings for external access to the resource.</p> </li> <li> <p> <code>Failed</code> - The access preview creation has failed.</p> </li> </ul>',
    ),
  ),
  'statusReason?': AccessPreviewStatusReasonSchema,
}).describe('Contains a summary of information about an access preview.')

export type AccessPreviewSummary = typeof AccessPreviewSummarySchema.infer

export const AccessPreviewsListSchema = type(AccessPreviewSummarySchema).array()

export type AccessPreviewsList = typeof AccessPreviewsListSchema.infer

export const ListAccessPreviewsResponseSchema = type({
  accessPreviews: type(AccessPreviewsListSchema).and(
    type('unknown').describe('A list of access previews retrieved for the analyzer.'),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
})

export type ListAccessPreviewsResponse = typeof ListAccessPreviewsResponseSchema.infer

export const AnalyzedResourceSummarySchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The ARN of the analyzed resource.'),
  ),
  resourceOwnerAccount: type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that owns the resource.'),
  ),
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The type of resource that was analyzed.'),
  ),
}).describe('Contains the ARN of the analyzed resource.')

export type AnalyzedResourceSummary = typeof AnalyzedResourceSummarySchema.infer

export const AnalyzedResourcesListSchema = type(AnalyzedResourceSummarySchema).array()

export type AnalyzedResourcesList = typeof AnalyzedResourcesListSchema.infer

export const ListAnalyzedResourcesResponseSchema = type({
  analyzedResources: type(AnalyzedResourcesListSchema).and(
    type('unknown').describe('A list of resources that were analyzed.'),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
}).describe('The response to the request.')

export type ListAnalyzedResourcesResponse = typeof ListAnalyzedResourcesResponseSchema.infer

export const AnalyzersListSchema = type(AnalyzerSummarySchema).array()

export type AnalyzersList = typeof AnalyzersListSchema.infer

export const ListAnalyzersResponseSchema = type({
  analyzers: type(AnalyzersListSchema).and(type('unknown').describe('The analyzers retrieved.')),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
}).describe('The response to the request.')

export type ListAnalyzersResponse = typeof ListAnalyzersResponseSchema.infer

export const ArchiveRulesListSchema = type(ArchiveRuleSummarySchema).array()

export type ArchiveRulesList = typeof ArchiveRulesListSchema.infer

export const ListArchiveRulesResponseSchema = type({
  archiveRules: type(ArchiveRulesListSchema).and(
    type('unknown').describe('A list of archive rules created for the specified analyzer.'),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
}).describe('The response to the request.')

export type ListArchiveRulesResponse = typeof ListArchiveRulesResponseSchema.infer

export const FindingSummarySchema = type({
  id: type(FindingIdSchema).and(type('unknown').describe('The ID of the finding.')),
  'principal?': type(PrincipalMapSchema).and(
    type('unknown').describe(
      'The external principal that has access to a resource within the zone of trust.',
    ),
  ),
  'action?': type(ActionListSchema).and(
    type('unknown').describe(
      'The action in the analyzed policy statement that an external principal has permission to use.',
    ),
  ),
  'resource?': type(StringSchema).and(
    type('unknown').describe('The resource that the external principal has access to.'),
  ),
  'isPublic?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the finding reports a resource that has a policy that allows public access.',
    ),
  ),
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the resource that the external principal has access to.'),
  ),
  condition: type(ConditionKeyMapSchema).and(
    type('unknown').describe(
      'The condition in the analyzed policy statement that resulted in a finding.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the finding was created.'),
  ),
  analyzedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the resource-based policy that generated the finding was analyzed.',
    ),
  ),
  updatedAt: type(TimestampSchema).and(
    type('unknown').describe('The time at which the finding was most recently updated.'),
  ),
  status: type(FindingStatusSchema).and(type('unknown').describe('The status of the finding.')),
  resourceOwnerAccount: type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that owns the resource.'),
  ),
  'error?': type(StringSchema).and(
    type('unknown').describe('The error that resulted in an Error finding.'),
  ),
  'sources?': type(FindingSourceListSchema).and(
    type('unknown').describe(
      'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
    ),
  ),
}).describe('Contains information about a finding.')

export type FindingSummary = typeof FindingSummarySchema.infer

export const FindingsListSchema = type(FindingSummarySchema).array()

export type FindingsList = typeof FindingsListSchema.infer

export const ListFindingsResponseSchema = type({
  findings: type(FindingsListSchema).and(
    type('unknown').describe(
      'A list of findings retrieved from the analyzer that match the filter criteria specified, if any.',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
}).describe('The response to the request.')

export type ListFindingsResponse = typeof ListFindingsResponseSchema.infer

export const OrderBySchema = type("'ASC' | 'DESC'")

export type OrderBy = typeof OrderBySchema.infer

export const PrincipalArnSchema = type('string').and(/arn:[^:]*:iam::[^:]*:(role|user)\/.{1,576}/)

export type PrincipalArn = typeof PrincipalArnSchema.infer

export const PolicyGenerationSchema = type({
  jobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
    ),
  ),
  principalArn: type(PrincipalArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM entity (user or role) for which you are generating a policy.',
    ),
  ),
  status: type(JobStatusSchema).and(
    type('unknown').describe('The status of the policy generation request.'),
  ),
  startedOn: type(TimestampSchema).and(
    type('unknown').describe('A timestamp of when the policy generation started.'),
  ),
  'completedOn?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of when the policy generation was completed.'),
  ),
}).describe('Contains details about the policy generation status and properties.')

export type PolicyGeneration = typeof PolicyGenerationSchema.infer

export const PolicyGenerationListSchema = type(PolicyGenerationSchema).array()

export type PolicyGenerationList = typeof PolicyGenerationListSchema.infer

export const ListPolicyGenerationsResponseSchema = type({
  policyGenerations: type(PolicyGenerationListSchema).and(
    type('unknown').describe(
      'A <code>PolicyGeneration</code> object that contains details about the generated policy.',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
})

export type ListPolicyGenerationsResponse = typeof ListPolicyGenerationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe('The tags that are applied to the specified resource.'),
  ),
}).describe('The response to the request.')

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const StartPolicyGenerationResponseSchema = type({
  jobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
    ),
  ),
})

export type StartPolicyGenerationResponse = typeof StartPolicyGenerationResponseSchema.infer

export const CloudTrailArnSchema = type('string').and(
  /arn:[^:]*:cloudtrail:[^:]*:[^:]*:trail\/.{1,576}/,
)

export type CloudTrailArn = typeof CloudTrailArnSchema.infer

export const RegionListSchema = type(StringSchema).array()

export type RegionList = typeof RegionListSchema.infer

export const TrailSchema = type({
  cloudTrailArn: type(CloudTrailArnSchema).and(
    type('unknown').describe(
      'Specifies the ARN of the trail. The format of a trail ARN is <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code>.',
    ),
  ),
  'regions?': type(RegionListSchema).and(
    type('unknown').describe(
      'A list of regions to get CloudTrail data from and analyze to generate a policy.',
    ),
  ),
  'allRegions?': type(BooleanSchema).and(
    type('unknown').describe(
      'Possible values are <code>true</code> or <code>false</code>. If set to <code>true</code>, IAM Access Analyzer retrieves CloudTrail data from all regions to analyze and generate a policy.',
    ),
  ),
}).describe('Contains details about the CloudTrail trail being analyzed to generate a policy.')

export type Trail = typeof TrailSchema.infer

export const TrailListSchema = type(TrailSchema).array()

export type TrailList = typeof TrailListSchema.infer

export const RoleArnSchema = type('string').and(/arn:[^:]*:iam::[^:]*:role\/.{1,576}/)

export type RoleArn = typeof RoleArnSchema.infer

export const TagResourceResponseSchema = type({}).describe('The response to the request.')

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).describe('The response to the request.')

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const ValidatePolicyFindingTypeSchema = type(
  "'ERROR' | 'SECURITY_WARNING' | 'SUGGESTION' | 'WARNING'",
)

export type ValidatePolicyFindingType = typeof ValidatePolicyFindingTypeSchema.infer

export const IssueCodeSchema = type('string')

export type IssueCode = typeof IssueCodeSchema.infer

export const LearnMoreLinkSchema = type('string')

export type LearnMoreLink = typeof LearnMoreLinkSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const SubstringSchema = type({
  start: type(IntegerSchema).and(
    type('unknown').describe('The start index of the substring, starting from 0.'),
  ),
  length: type(IntegerSchema).and(type('unknown').describe('The length of the substring.')),
}).describe('A reference to a substring of a literal string in a JSON document.')

export type Substring = typeof SubstringSchema.infer

export const PathElementSchema = type({
  'index?': type(IntegerSchema).and(
    type('unknown').describe('Refers to an index in a JSON array.'),
  ),
  'key?': type(StringSchema).and(type('unknown').describe('Refers to a key in a JSON object.')),
  'substring?': type(SubstringSchema).and(
    type('unknown').describe('Refers to a substring of a literal string in a JSON object.'),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe('Refers to the value associated with a given key in a JSON object.'),
  ),
}).describe('A single element in a path through the JSON representation of a policy.')

export type PathElement = typeof PathElementSchema.infer

export const PathElementListSchema = type(PathElementSchema).array()

export type PathElementList = typeof PathElementListSchema.infer

export const PositionSchema = type({
  line: type(IntegerSchema).and(
    type('unknown').describe('The line of the position, starting from 1.'),
  ),
  column: type(IntegerSchema).and(
    type('unknown').describe('The column of the position, starting from 0.'),
  ),
  offset: type(IntegerSchema).and(
    type('unknown').describe(
      'The offset within the policy that corresponds to the position, starting from 0.',
    ),
  ),
}).describe('A position in a policy.')

export type Position = typeof PositionSchema.infer

export const SpanSchema = type({
  start: type(PositionSchema).and(
    type('unknown').describe('The start position of the span (inclusive).'),
  ),
  end: type(PositionSchema).and(
    type('unknown').describe('The end position of the span (exclusive).'),
  ),
}).describe(
  'A span in a policy. The span consists of a start position (inclusive) and end position (exclusive).',
)

export type Span = typeof SpanSchema.infer

export const LocationSchema = type({
  path: type(PathElementListSchema).and(
    type('unknown').describe('A path in a policy, represented as a sequence of path elements.'),
  ),
  span: type(SpanSchema).and(type('unknown').describe('A span in a policy.')),
}).describe(
  'A location in a policy that is represented as a path through the JSON representation and a corresponding span.',
)

export type Location = typeof LocationSchema.infer

export const LocationListSchema = type(LocationSchema).array()

export type LocationList = typeof LocationListSchema.infer

export const ValidatePolicyFindingSchema = type({
  findingDetails: type(StringSchema).and(
    type('unknown').describe(
      'A localized message that explains the finding and provides guidance on how to address it.',
    ),
  ),
  findingType: type(ValidatePolicyFindingTypeSchema).and(
    type('unknown').describe(
      '<p>The impact of the finding.</p> <p>Security warnings report when the policy allows access that we consider overly permissive.</p> <p>Errors report when a part of the policy is not functional.</p> <p>Warnings report non-security issues when a policy does not conform to policy writing best practices.</p> <p>Suggestions recommend stylistic improvements in the policy that do not impact access.</p>',
    ),
  ),
  issueCode: type(IssueCodeSchema).and(
    type('unknown').describe(
      'The issue code provides an identifier of the issue associated with this finding.',
    ),
  ),
  learnMoreLink: type(LearnMoreLinkSchema).and(
    type('unknown').describe('A link to additional documentation about the type of finding.'),
  ),
  locations: type(LocationListSchema).and(
    type('unknown').describe(
      'The list of locations in the policy document that are related to the finding. The issue code provides a summary of an issue identified by the finding.',
    ),
  ),
}).describe(
  'A finding in a policy. Each finding is an actionable recommendation that can be used to improve the policy.',
)

export type ValidatePolicyFinding = typeof ValidatePolicyFindingSchema.infer

export const ValidatePolicyFindingListSchema = type(ValidatePolicyFindingSchema).array()

export type ValidatePolicyFindingList = typeof ValidatePolicyFindingListSchema.infer

export const ValidatePolicyResponseSchema = type({
  findings: type(ValidatePolicyFindingListSchema).and(
    type('unknown').describe(
      'The list of findings in a policy returned by IAM Access Analyzer based on its suite of policy checks.',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
})

export type ValidatePolicyResponse = typeof ValidatePolicyResponseSchema.infer

export const AccessPointArnSchema = type('string').and(/arn:[^:]*:s3:[^:]*:[^:]*:accesspoint\/.*/)

export type AccessPointArn = typeof AccessPointArnSchema.infer

export const ApplyArchiveRuleRequestSchema = type({
  analyzerArn: type(AnalyzerArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) of the analyzer.'),
  ),
  ruleName: type(NameSchema).and(type('unknown').describe('The name of the rule to apply.')),
  'clientToken?': type(StringSchema).and(type('unknown').describe('A client token.')),
}).describe('Retroactively applies an archive rule.')

export type ApplyArchiveRuleRequest = typeof ApplyArchiveRuleRequestSchema.infer

export const CancelPolicyGenerationRequestSchema = type({})

export type CancelPolicyGenerationRequest = typeof CancelPolicyGenerationRequestSchema.infer

export const CloudTrailDetailsSchema = type({
  trails: type(TrailListSchema).and(
    type('unknown').describe('A <code>Trail</code> object that contains settings for a trail.'),
  ),
  accessRole: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and service last accessed information.',
    ),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
    ),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
    ),
  ),
}).describe('Contains information about CloudTrail access.')

export type CloudTrailDetails = typeof CloudTrailDetailsSchema.infer

export const TrailPropertiesSchema = type({
  cloudTrailArn: type(CloudTrailArnSchema).and(
    type('unknown').describe(
      'Specifies the ARN of the trail. The format of a trail ARN is <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code>.',
    ),
  ),
  'regions?': type(RegionListSchema).and(
    type('unknown').describe(
      'A list of regions to get CloudTrail data from and analyze to generate a policy.',
    ),
  ),
  'allRegions?': type(BooleanSchema).and(
    type('unknown').describe(
      'Possible values are <code>true</code> or <code>false</code>. If set to <code>true</code>, IAM Access Analyzer retrieves CloudTrail data from all regions to analyze and generate a policy.',
    ),
  ),
}).describe('Contains details about the CloudTrail trail being analyzed to generate a policy.')

export type TrailProperties = typeof TrailPropertiesSchema.infer

export const TrailPropertiesListSchema = type(TrailPropertiesSchema).array()

export type TrailPropertiesList = typeof TrailPropertiesListSchema.infer

export const CloudTrailPropertiesSchema = type({
  trailProperties: type(TrailPropertiesListSchema).and(
    type('unknown').describe(
      'A <code>TrailProperties</code> object that contains settings for trail properties.',
    ),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
    ),
  ),
  endTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
    ),
  ),
}).describe('Contains information about CloudTrail access.')

export type CloudTrailProperties = typeof CloudTrailPropertiesSchema.infer

export const ConfigurationsMapKeySchema = type('string')

export type ConfigurationsMapKey = typeof ConfigurationsMapKeySchema.infer

export const CreateAccessPreviewRequestSchema = type({
  analyzerArn: type(AnalyzerArnSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
    ),
  ),
  configurations: type(ConfigurationsMapSchema).and(
    type('unknown').describe(
      'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
    ),
  ),
  'clientToken?': type(StringSchema).and(type('unknown').describe('A client token.')),
})

export type CreateAccessPreviewRequest = typeof CreateAccessPreviewRequestSchema.infer

export const InlineArchiveRulesListSchema = type(InlineArchiveRuleSchema).array()

export type InlineArchiveRulesList = typeof InlineArchiveRulesListSchema.infer

export const CreateAnalyzerRequestSchema = type({
  analyzerName: type(NameSchema).and(
    type('unknown').describe('The name of the analyzer to create.'),
  ),
  type: type(TypeSchema).and(
    type('unknown').describe(
      'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
    ),
  ),
  'archiveRules?': type(InlineArchiveRulesListSchema).and(
    type('unknown').describe(
      'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
    ),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('The tags to apply to the analyzer.')),
  'clientToken?': type(StringSchema).and(type('unknown').describe('A client token.')),
}).describe('Creates an analyzer.')

export type CreateAnalyzerRequest = typeof CreateAnalyzerRequestSchema.infer

export const CreateArchiveRuleRequestSchema = type({
  ruleName: type(NameSchema).and(type('unknown').describe('The name of the rule to create.')),
  filter: type(FilterCriteriaMapSchema).and(type('unknown').describe('The criteria for the rule.')),
  'clientToken?': type(StringSchema).and(type('unknown').describe('A client token.')),
}).describe('Creates an archive rule.')

export type CreateArchiveRuleRequest = typeof CreateArchiveRuleRequestSchema.infer

export const DeleteAnalyzerRequestSchema = type({}).describe('Deletes an analyzer.')

export type DeleteAnalyzerRequest = typeof DeleteAnalyzerRequestSchema.infer

export const DeleteArchiveRuleRequestSchema = type({}).describe('Deletes an archive rule.')

export type DeleteArchiveRuleRequest = typeof DeleteArchiveRuleRequestSchema.infer

export const FindingIdListSchema = type(FindingIdSchema).array()

export type FindingIdList = typeof FindingIdListSchema.infer

export const FindingStatusUpdateSchema = type("'ACTIVE' | 'ARCHIVED'")

export type FindingStatusUpdate = typeof FindingStatusUpdateSchema.infer

export const GeneratedPolicyPropertiesSchema = type({
  'isComplete?': type(BooleanSchema).and(
    type('unknown').describe(
      'This value is set to <code>true</code> if the generated policy contains all possible actions for a service that IAM Access Analyzer identified from the CloudTrail trail that you specified, and <code>false</code> otherwise.',
    ),
  ),
  principalArn: type(PrincipalArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM entity (user or role) for which you are generating a policy.',
    ),
  ),
  'cloudTrailProperties?': type(CloudTrailPropertiesSchema).and(
    type('unknown').describe(
      'Lists details about the <code>Trail</code> used to generated policy.',
    ),
  ),
}).describe('Contains the generated policy details.')

export type GeneratedPolicyProperties = typeof GeneratedPolicyPropertiesSchema.infer

export const GetAccessPreviewRequestSchema = type({})

export type GetAccessPreviewRequest = typeof GetAccessPreviewRequestSchema.infer

export const GetAnalyzedResourceRequestSchema = type({}).describe('Retrieves an analyzed resource.')

export type GetAnalyzedResourceRequest = typeof GetAnalyzedResourceRequestSchema.infer

export const GetAnalyzerRequestSchema = type({}).describe('Retrieves an analyzer.')

export type GetAnalyzerRequest = typeof GetAnalyzerRequestSchema.infer

export const GetArchiveRuleRequestSchema = type({}).describe('Retrieves an archive rule.')

export type GetArchiveRuleRequest = typeof GetArchiveRuleRequestSchema.infer

export const GetFindingRequestSchema = type({}).describe('Retrieves a finding.')

export type GetFindingRequest = typeof GetFindingRequestSchema.infer

export const GetGeneratedPolicyRequestSchema = type({})

export type GetGeneratedPolicyRequest = typeof GetGeneratedPolicyRequestSchema.infer

export const KmsConstraintsKeySchema = type('string')

export type KmsConstraintsKey = typeof KmsConstraintsKeySchema.infer

export const ListAccessPreviewFindingsRequestSchema = type({
  analyzerArn: type(AnalyzerArnSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
    ),
  ),
  'filter?': type(FilterCriteriaMapSchema).and(
    type('unknown').describe('Criteria to filter the returned findings.'),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
})

export type ListAccessPreviewFindingsRequest = typeof ListAccessPreviewFindingsRequestSchema.infer

export const ListAccessPreviewsRequestSchema = type({})

export type ListAccessPreviewsRequest = typeof ListAccessPreviewsRequestSchema.infer

export const ListAnalyzedResourcesRequestSchema = type({
  analyzerArn: type(AnalyzerArnSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(type('unknown').describe('The type of resource.')),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
}).describe('Retrieves a list of resources that have been analyzed.')

export type ListAnalyzedResourcesRequest = typeof ListAnalyzedResourcesRequestSchema.infer

export const ListAnalyzersRequestSchema = type({}).describe('Retrieves a list of analyzers.')

export type ListAnalyzersRequest = typeof ListAnalyzersRequestSchema.infer

export const ListArchiveRulesRequestSchema = type({}).describe(
  'Retrieves a list of archive rules created for the specified analyzer.',
)

export type ListArchiveRulesRequest = typeof ListArchiveRulesRequestSchema.infer

export const SortCriteriaSchema = type({
  'attributeName?': type(StringSchema).and(
    type('unknown').describe('The name of the attribute to sort on.'),
  ),
  'orderBy?': type(OrderBySchema).and(
    type('unknown').describe('The sort order, ascending or descending.'),
  ),
}).describe('The criteria used to sort.')

export type SortCriteria = typeof SortCriteriaSchema.infer

export const ListFindingsRequestSchema = type({
  analyzerArn: type(AnalyzerArnSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
    ),
  ),
  'filter?': type(FilterCriteriaMapSchema).and(
    type('unknown').describe('A filter to match for the findings to return.'),
  ),
  'sort?': type(SortCriteriaSchema).and(
    type('unknown').describe('The sort order for the findings returned.'),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used for pagination of results returned.'),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
}).describe('Retrieves a list of findings generated by the specified analyzer.')

export type ListFindingsRequest = typeof ListFindingsRequestSchema.infer

export const ListPolicyGenerationsRequestMaxResultsIntegerSchema = type('number.integer >= 1')

export type ListPolicyGenerationsRequestMaxResultsInteger =
  typeof ListPolicyGenerationsRequestMaxResultsIntegerSchema.infer

export const ListPolicyGenerationsRequestSchema = type({})

export type ListPolicyGenerationsRequest = typeof ListPolicyGenerationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).describe(
  'Retrieves a list of tags applied to the specified resource.',
)

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const LocaleSchema = type(
  "'DE' | 'EN' | 'ES' | 'FR' | 'IT' | 'JA' | 'KO' | 'PT_BR' | 'ZH_CN' | 'ZH_TW'",
)

export type Locale = typeof LocaleSchema.infer

export const PolicyDocumentSchema = type('string')

export type PolicyDocument = typeof PolicyDocumentSchema.infer

export const PolicyGenerationDetailsSchema = type({
  principalArn: type(PrincipalArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM entity (user or role) for which you are generating a policy.',
    ),
  ),
}).describe('Contains the ARN details about the IAM entity for which the policy is generated.')

export type PolicyGenerationDetails = typeof PolicyGenerationDetailsSchema.infer

export const PolicyNameSchema = type('string')

export type PolicyName = typeof PolicyNameSchema.infer

export const PolicyTypeSchema = type(
  "'IDENTITY_POLICY' | 'RESOURCE_POLICY' | 'SERVICE_CONTROL_POLICY'",
)

export type PolicyType = typeof PolicyTypeSchema.infer

export const RdsDbClusterSnapshotAttributeNameSchema = type('string')

export type RdsDbClusterSnapshotAttributeName = typeof RdsDbClusterSnapshotAttributeNameSchema.infer

export const RdsDbSnapshotAttributeNameSchema = type('string')

export type RdsDbSnapshotAttributeName = typeof RdsDbSnapshotAttributeNameSchema.infer

export const StartPolicyGenerationRequestSchema = type({
  policyGenerationDetails: type(PolicyGenerationDetailsSchema).and(
    type('unknown').describe(
      'Contains the ARN of the IAM entity (user or role) for which you are generating a policy.',
    ),
  ),
  'cloudTrailDetails?': type(CloudTrailDetailsSchema).and(
    type('unknown').describe(
      'A <code>CloudTrailDetails</code> object that contains details about a <code>Trail</code> that you want to analyze to generate policies.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p>',
    ),
  ),
})

export type StartPolicyGenerationRequest = typeof StartPolicyGenerationRequestSchema.infer

export const StartResourceScanRequestSchema = type({
  analyzerArn: type(AnalyzerArnSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
    ),
  ),
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The ARN of the resource to scan.'),
  ),
  'resourceOwnerAccount?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
    ),
  ),
}).describe('Starts a scan of the policies applied to the specified resource.')

export type StartResourceScanRequest = typeof StartResourceScanRequestSchema.infer

export const TagKeysSchema = type(StringSchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagsMapSchema).and(type('unknown').describe('The tags to add to the resource.')),
}).describe('Adds a tag to the specified resource.')

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).describe(
  'Removes a tag from the specified resource.',
)

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateArchiveRuleRequestSchema = type({
  filter: type(FilterCriteriaMapSchema).and(
    type('unknown').describe(
      'A filter to match for the rules to update. Only rules that match the filter are updated.',
    ),
  ),
  'clientToken?': type(StringSchema).and(type('unknown').describe('A client token.')),
}).describe('Updates the specified archive rule.')

export type UpdateArchiveRuleRequest = typeof UpdateArchiveRuleRequestSchema.infer

export const UpdateFindingsRequestSchema = type({
  analyzerArn: type(AnalyzerArnSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
    ),
  ),
  status: type(FindingStatusUpdateSchema).and(
    type('unknown').describe(
      'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
    ),
  ),
  'ids?': type(FindingIdListSchema).and(
    type('unknown').describe('The IDs of the findings to update.'),
  ),
  'resourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN of the resource identified in the finding.'),
  ),
  'clientToken?': type(StringSchema).and(type('unknown').describe('A client token.')),
}).describe('Updates findings with the new values provided in the request.')

export type UpdateFindingsRequest = typeof UpdateFindingsRequestSchema.infer

export const ValidatePolicyResourceTypeSchema = type(
  "'AWS::S3::Bucket' | 'AWS::S3::AccessPoint' | 'AWS::S3::MultiRegionAccessPoint' | 'AWS::S3ObjectLambda::AccessPoint' | 'AWS::IAM::AssumeRolePolicyDocument'",
)

export type ValidatePolicyResourceType = typeof ValidatePolicyResourceTypeSchema.infer

export const ValidatePolicyRequestSchema = type({
  'locale?': type(LocaleSchema).and(
    type('unknown').describe('The locale to use for localizing the findings.'),
  ),
  policyDocument: type(PolicyDocumentSchema).and(
    type('unknown').describe('The JSON policy document to use as the content for the policy.'),
  ),
  policyType: type(PolicyTypeSchema).and(
    type('unknown').describe(
      '<p>The type of policy to validate. Identity policies grant permissions to IAM principals. Identity policies include managed and inline policies for IAM roles, users, and groups. They also include service-control policies (SCPs) that are attached to an Amazon Web Services organization, organizational unit (OU), or an account.</p> <p>Resource policies grant permissions on Amazon Web Services resources. Resource policies include trust policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic input such as identity policy or resource policy or a specific input such as managed policy or Amazon S3 bucket policy. </p>',
    ),
  ),
  'validatePolicyResourceType?': type(ValidatePolicyResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of resource to attach to your resource policy. Specify a value for the policy validation resource type only if the policy type is <code>RESOURCE_POLICY</code>. For example, to validate a resource policy to attach to an Amazon S3 bucket, you can choose <code>AWS::S3::Bucket</code> for the policy validation resource type.</p> <p>For resource types not supported as valid values, IAM Access Analyzer runs policy checks that apply to all resource policies. For example, to validate a resource policy to attach to a KMS key, do not specify a value for the policy validation resource type and IAM Access Analyzer will run policy checks that apply to all resource policies.</p>',
    ),
  ),
})

export type ValidatePolicyRequest = typeof ValidatePolicyRequestSchema.infer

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

export const putArchiveRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      analyzerArn: type('string')
        .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .describe('The Amazon resource name (ARN) of the analyzer.'),
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the rule to apply.'),
      'clientToken?': type('string').describe('A client token.'),
    })['~standard'],
  },
})

export const getPolicyGenerationJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeResourcePlaceholders?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeServiceLevelTemplate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetGeneratedPolicyResponseSchema['~standard'] },
})

export const putPolicyGenerationJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CancelPolicyGenerationResponseSchema['~standard'] },
})

export const getPolicyGenerationHandler = defineHandler({
  query: {
    '~standard': type({
      'principalArn?': type('string').and(/arn:[^:]*:iam::[^:]*:(role|user)\/.{1,576}/),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPolicyGenerationsResponseSchema['~standard'] },
})

export const putPolicyGenerationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      policyGenerationDetails: type({
        'principalArn?': type(PrincipalArnSchema).and(
          type('unknown').describe(
            'The ARN of the IAM entity (user or role) for which you are generating a policy.',
          ),
        ),
      }).describe(
        'Contains the ARN details about the IAM entity for which the policy is generated.',
      ),
      'cloudTrailDetails?': type({
        'trails?': type(TrailListSchema).and(
          type('unknown').describe(
            'A <code>Trail</code> object that contains settings for a trail.',
          ),
        ),
        'accessRole?': type(RoleArnSchema).and(
          type('unknown').describe(
            'The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and service last accessed information.',
          ),
        ),
        'startTime?': type(TimestampSchema).and(
          type('unknown').describe(
            'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
          ),
        ),
        'endTime?': type(TimestampSchema).and(
          type('unknown').describe(
            'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
          ),
        ),
      }).describe('Contains information about CloudTrail access.'),
      'clientToken?': type('string').describe(
        '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': StartPolicyGenerationResponseSchema['~standard'] },
})

export const postPolicyValidationHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'locale?': type(
        "'DE' | 'EN' | 'ES' | 'FR' | 'IT' | 'JA' | 'KO' | 'PT_BR' | 'ZH_CN' | 'ZH_TW'",
      ).describe('The locale to use for localizing the findings.'),
      policyDocument: type('string').describe(
        'The JSON policy document to use as the content for the policy.',
      ),
      policyType: type("'IDENTITY_POLICY' | 'RESOURCE_POLICY' | 'SERVICE_CONTROL_POLICY'").describe(
        '<p>The type of policy to validate. Identity policies grant permissions to IAM principals. Identity policies include managed and inline policies for IAM roles, users, and groups. They also include service-control policies (SCPs) that are attached to an Amazon Web Services organization, organizational unit (OU), or an account.</p> <p>Resource policies grant permissions on Amazon Web Services resources. Resource policies include trust policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic input such as identity policy or resource policy or a specific input such as managed policy or Amazon S3 bucket policy. </p>',
      ),
      'validatePolicyResourceType?': type(
        "'AWS::S3::Bucket' | 'AWS::S3::AccessPoint' | 'AWS::S3::MultiRegionAccessPoint' | 'AWS::S3ObjectLambda::AccessPoint' | 'AWS::IAM::AssumeRolePolicyDocument'",
      ).describe(
        '<p>The type of resource to attach to your resource policy. Specify a value for the policy validation resource type only if the policy type is <code>RESOURCE_POLICY</code>. For example, to validate a resource policy to attach to an Amazon S3 bucket, you can choose <code>AWS::S3::Bucket</code> for the policy validation resource type.</p> <p>For resource types not supported as valid values, IAM Access Analyzer runs policy checks that apply to all resource policies. For example, to validate a resource policy to attach to a KMS key, do not specify a value for the policy validation resource type and IAM Access Analyzer will run policy checks that apply to all resource policies.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': ValidatePolicyResponseSchema['~standard'] },
})

export const putAccessPreviewHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      analyzerArn: type('string')
        .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .describe(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
        ),
      configurations: type({ '[string]': ConfigurationSchema }).describe(
        'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
      ),
      'clientToken?': type('string').describe('A client token.'),
    })['~standard'],
  },
  response: { '~standard': CreateAccessPreviewResponseSchema['~standard'] },
})

export const getAccessPreviewAccessPreviewIdAnalyzerArnHandler = defineHandler({
  param: {
    '~standard': type({
      accessPreviewId: type('string').and(
        /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAccessPreviewResponseSchema['~standard'] },
})

export const postAccessPreviewAccessPreviewIdHandler = defineHandler({
  param: {
    '~standard': type({
      accessPreviewId: type('string').and(
        /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      analyzerArn: type('string')
        .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .describe(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
        ),
      'filter?': type({ '[string]': CriterionSchema }).describe(
        'Criteria to filter the returned findings.',
      ),
      'nextToken?': type('string').describe('A token used for pagination of results returned.'),
      'maxResults?': type('number.integer').describe(
        'The maximum number of results to return in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListAccessPreviewFindingsResponseSchema['~standard'] },
})

export const getAnalyzerHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': "'ACCOUNT' | 'ORGANIZATION'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAnalyzersResponseSchema['~standard'] },
})

export const putAnalyzerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the analyzer to create.'),
      type: type("'ACCOUNT' | 'ORGANIZATION'").describe(
        'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
      ),
      'archiveRules?': type(InlineArchiveRuleSchema)
        .array()
        .describe(
          'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
        ),
      'tags?': type({ '[string]': StringSchema }).describe('The tags to apply to the analyzer.'),
      'clientToken?': type('string').describe('A client token.'),
    })['~standard'],
  },
  response: { '~standard': CreateAnalyzerResponseSchema['~standard'] },
})

export const getAnalyzerAnalyzerNameArchiveRuleHandler = defineHandler({
  param: {
    '~standard': type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListArchiveRulesResponseSchema['~standard'] },
})

export const putAnalyzerAnalyzerNameArchiveRuleHandler = defineHandler({
  param: {
    '~standard': type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the rule to create.'),
      filter: type({ '[string]': CriterionSchema }).describe('The criteria for the rule.'),
      'clientToken?': type('string').describe('A client token.'),
    })['~standard'],
  },
})

export const getAnalyzerAnalyzerNameHandler = defineHandler({
  param: {
    '~standard': type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAnalyzerResponseSchema['~standard'] },
})

export const deleteAnalyzerAnalyzerNameHandler = defineHandler({
  param: {
    '~standard': type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'clientToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getAnalyzerAnalyzerNameArchiveRuleRuleNameHandler = defineHandler({
  param: {
    '~standard': type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetArchiveRuleResponseSchema['~standard'] },
})

export const putAnalyzerAnalyzerNameArchiveRuleRuleNameHandler = defineHandler({
  param: {
    '~standard': type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      filter: type({ '[string]': CriterionSchema }).describe(
        'A filter to match for the rules to update. Only rules that match the filter are updated.',
      ),
      'clientToken?': type('string').describe('A client token.'),
    })['~standard'],
  },
})

export const deleteAnalyzerAnalyzerNameArchiveRuleRuleNameHandler = defineHandler({
  param: {
    '~standard': type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'clientToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getAnalyzedResourceAnalyzerArnResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      resourceArn: type('string').and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAnalyzedResourceResponseSchema['~standard'] },
})

export const getFindingIdAnalyzerArnHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFindingResponseSchema['~standard'] },
})

export const putFindingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      analyzerArn: type('string')
        .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .describe(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
        ),
      status: type("'ACTIVE' | 'ARCHIVED'").describe(
        'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
      ),
      'ids?': type(FindingIdSchema).array().describe('The IDs of the findings to update.'),
      'resourceArn?': type('string')
        .and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
        .describe('The ARN of the resource identified in the finding.'),
      'clientToken?': type('string').describe('A client token.'),
    })['~standard'],
  },
})

export const postFindingHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      analyzerArn: type('string')
        .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .describe(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
        ),
      'filter?': type({ '[string]': CriterionSchema }).describe(
        'A filter to match for the findings to return.',
      ),
      'sort?': type({
        'attributeName?': type(StringSchema).and(
          type('unknown').describe('The name of the attribute to sort on.'),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe('The sort order, ascending or descending.'),
        ),
      }).describe('The criteria used to sort.'),
      'nextToken?': type('string').describe('A token used for pagination of results returned.'),
      'maxResults?': type('number.integer').describe(
        'The maximum number of results to return in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListFindingsResponseSchema['~standard'] },
})

export const getAccessPreviewAnalyzerArnHandler = defineHandler({
  query: {
    '~standard': type({
      analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      'nextToken?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAccessPreviewsResponseSchema['~standard'] },
})

export const postAnalyzedResourceHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      analyzerArn: type('string')
        .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .describe(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
        ),
      'resourceType?': type(
        "'AWS::S3::Bucket' | 'AWS::IAM::Role' | 'AWS::SQS::Queue' | 'AWS::Lambda::Function' | 'AWS::Lambda::LayerVersion' | 'AWS::KMS::Key' | 'AWS::SecretsManager::Secret' | 'AWS::EFS::FileSystem' | 'AWS::EC2::Snapshot' | 'AWS::ECR::Repository' | 'AWS::RDS::DBSnapshot' | 'AWS::RDS::DBClusterSnapshot' | 'AWS::SNS::Topic'",
      ).describe('The type of resource.'),
      'nextToken?': type('string').describe('A token used for pagination of results returned.'),
      'maxResults?': type('number.integer').describe(
        'The maximum number of results to return in the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListAnalyzedResourcesResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': StringSchema }).describe('The tags to add to the resource.'),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postResourceScanHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      analyzerArn: type('string')
        .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .describe(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
        ),
      resourceArn: type('string')
        .and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
        .describe('The ARN of the resource to scan.'),
      'resourceOwnerAccount?': type('string').describe(
        'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
      ),
    })['~standard'],
  },
})
