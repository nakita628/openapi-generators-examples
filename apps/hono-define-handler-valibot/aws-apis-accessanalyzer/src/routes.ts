import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const CancelPolicyGenerationResponseSchema = v.partial(v.object({}))

export type CancelPolicyGenerationResponse = v.InferOutput<
  typeof CancelPolicyGenerationResponseSchema
>

export const AccessPreviewIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
)

export type AccessPreviewId = v.InferOutput<typeof AccessPreviewIdSchema>

export const CreateAccessPreviewResponseSchema = v.object({
  id: v.intersect([
    AccessPreviewIdSchema,
    v.pipe(v.any(), v.description('The unique ID for the access preview.')),
  ]),
})

export type CreateAccessPreviewResponse = v.InferOutput<typeof CreateAccessPreviewResponseSchema>

export const EbsUserIdSchema = v.string()

export type EbsUserId = v.InferOutput<typeof EbsUserIdSchema>

export const EbsUserIdListSchema = v.array(EbsUserIdSchema)

export type EbsUserIdList = v.InferOutput<typeof EbsUserIdListSchema>

export const EbsGroupSchema = v.string()

export type EbsGroup = v.InferOutput<typeof EbsGroupSchema>

export const EbsGroupListSchema = v.array(EbsGroupSchema)

export type EbsGroupList = v.InferOutput<typeof EbsGroupListSchema>

export const EbsSnapshotDataEncryptionKeyIdSchema = v.string()

export type EbsSnapshotDataEncryptionKeyId = v.InferOutput<
  typeof EbsSnapshotDataEncryptionKeyIdSchema
>

export const EbsSnapshotConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      userIds: v.intersect([
        EbsUserIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IDs of the Amazon Web Services accounts that have access to the Amazon EBS volume snapshot.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>userIds</code>, then the access preview uses the existing shared <code>userIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>userIds</code>, then the access preview considers the snapshot without any <code>userIds</code>.</p> </li> <li> <p>To propose deletion of existing shared <code>accountIds</code>, you can specify an empty list for <code>userIds</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      groups: v.intersect([
        EbsGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The groups that have access to the Amazon EBS volume snapshot. If the value <code>all</code> is specified, then the Amazon EBS volume snapshot is public.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>groups</code>, then the access preview uses the existing shared <code>groups</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>groups</code>, then the access preview considers the snapshot without any <code>groups</code>.</p> </li> <li> <p>To propose deletion of existing shared <code>groups</code>, you can specify an empty list for <code>groups</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      kmsKeyId: v.intersect([
        EbsSnapshotDataEncryptionKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The KMS key identifier for an encrypted Amazon EBS volume snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>kmsKeyId</code>, the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The proposed access control configuration for an Amazon EBS volume snapshot. You can propose a configuration for a new Amazon EBS volume snapshot or an Amazon EBS volume snapshot that you own by specifying the user IDs, groups, and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifySnapshotAttribute.html">ModifySnapshotAttribute</a>.',
  ),
)

export type EbsSnapshotConfiguration = v.InferOutput<typeof EbsSnapshotConfigurationSchema>

export const EcrRepositoryPolicySchema = v.string()

export type EcrRepositoryPolicy = v.InferOutput<typeof EcrRepositoryPolicySchema>

export const EcrRepositoryConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      repositoryPolicy: v.intersect([
        EcrRepositoryPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON repository policy text to apply to the Amazon ECR repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Private repository policy examples</a> in the <i>Amazon ECR User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The proposed access control configuration for an Amazon ECR repository. You can propose a configuration for a new Amazon ECR repository or an existing Amazon ECR repository that you own by specifying the Amazon ECR policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_Repository.html">Repository</a>.</p> <ul> <li> <p>If the configuration is for an existing Amazon ECR repository and you do not specify the Amazon ECR policy, then the access preview uses the existing Amazon ECR policy for the repository.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon ECR repository without a policy.</p> </li> <li> <p>To propose deletion of an existing Amazon ECR repository policy, you can specify an empty string for the Amazon ECR policy.</p> </li> </ul>',
  ),
)

export type EcrRepositoryConfiguration = v.InferOutput<typeof EcrRepositoryConfigurationSchema>

export const IamTrustPolicySchema = v.string()

export type IamTrustPolicy = v.InferOutput<typeof IamTrustPolicySchema>

export const IamRoleConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      trustPolicy: v.intersect([
        IamTrustPolicySchema,
        v.pipe(v.any(), v.description('The proposed trust policy for the IAM role.')),
      ]),
    }),
  ),
  v.description(
    'The proposed access control configuration for an IAM role. You can propose a configuration for a new IAM role or an existing IAM role that you own by specifying the trust policy. If the configuration is for a new IAM role, you must specify the trust policy. If the configuration is for an existing IAM role that you own and you do not propose the trust policy, the access preview uses the existing trust policy for the role. The proposed trust policy cannot be an empty string. For more information about role trust policy limits, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a>.',
  ),
)

export type IamRoleConfiguration = v.InferOutput<typeof IamRoleConfigurationSchema>

export const EfsFileSystemPolicySchema = v.string()

export type EfsFileSystemPolicy = v.InferOutput<typeof EfsFileSystemPolicySchema>

export const EfsFileSystemConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      fileSystemPolicy: v.intersect([
        EfsFileSystemPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON policy definition to apply to the Amazon EFS file system. For more information on the elements that make up a file system policy, see <a href="https://docs.aws.amazon.com/efs/latest/ug/access-control-overview.html#access-control-manage-access-intro-resource-policies">Amazon EFS Resource-based policies</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The proposed access control configuration for an Amazon EFS file system. You can propose a configuration for a new Amazon EFS file system or an existing Amazon EFS file system that you own by specifying the Amazon EFS policy. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/using-fs.html">Using file systems in Amazon EFS</a>.</p> <ul> <li> <p>If the configuration is for an existing Amazon EFS file system and you do not specify the Amazon EFS policy, then the access preview uses the existing Amazon EFS policy for the file system.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon EFS file system without a policy.</p> </li> <li> <p>To propose deletion of an existing Amazon EFS file system policy, you can specify an empty string for the Amazon EFS policy.</p> </li> </ul>',
  ),
)

export type EfsFileSystemConfiguration = v.InferOutput<typeof EfsFileSystemConfigurationSchema>

export const KmsKeyPolicySchema = v.string()

export type KmsKeyPolicy = v.InferOutput<typeof KmsKeyPolicySchema>

export const KmsKeyPoliciesMapSchema = v.record(v.string(), KmsKeyPolicySchema)

export type KmsKeyPoliciesMap = v.InferOutput<typeof KmsKeyPoliciesMapSchema>

export const KmsGrantOperationSchema = v.picklist([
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
])

export type KmsGrantOperation = v.InferOutput<typeof KmsGrantOperationSchema>

export const KmsGrantOperationsListSchema = v.array(KmsGrantOperationSchema)

export type KmsGrantOperationsList = v.InferOutput<typeof KmsGrantOperationsListSchema>

export const GranteePrincipalSchema = v.string()

export type GranteePrincipal = v.InferOutput<typeof GranteePrincipalSchema>

export const RetiringPrincipalSchema = v.string()

export type RetiringPrincipal = v.InferOutput<typeof RetiringPrincipalSchema>

export const KmsConstraintsValueSchema = v.string()

export type KmsConstraintsValue = v.InferOutput<typeof KmsConstraintsValueSchema>

export const KmsConstraintsMapSchema = v.record(v.string(), KmsConstraintsValueSchema)

export type KmsConstraintsMap = v.InferOutput<typeof KmsConstraintsMapSchema>

export const KmsGrantConstraintsSchema = v.pipe(
  v.partial(
    v.object({
      encryptionContextEquals: v.intersect([
        KmsConstraintsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key-value pairs that must match the encryption context in the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operation</a> request. The grant allows the operation only when the encryption context in the request is the same as the encryption context specified in this constraint.',
          ),
        ),
      ]),
      encryptionContextSubset: v.intersect([
        KmsConstraintsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key-value pairs that must be included in the encryption context of the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operation</a> request. The grant allows the cryptographic operation only when the encryption context in the request includes the key-value pairs specified in this constraint, although it can include additional key-value pairs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Use this structure to propose allowing <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a> in the grant only when the operation request includes the specified <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">encryption context</a>. You can specify only one type of encryption context. An empty map is treated as not specified. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_GrantConstraints.html">GrantConstraints</a>.',
  ),
)

export type KmsGrantConstraints = v.InferOutput<typeof KmsGrantConstraintsSchema>

export const IssuingAccountSchema = v.string()

export type IssuingAccount = v.InferOutput<typeof IssuingAccountSchema>

export const KmsGrantConfigurationSchema = v.pipe(
  v.object({
    operations: v.intersect([
      KmsGrantOperationsListSchema,
      v.pipe(v.any(), v.description('A list of operations that the grant permits.')),
    ]),
    granteePrincipal: v.intersect([
      GranteePrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The principal that is given permission to perform the operations that the grant permits.',
        ),
      ),
    ]),
    retiringPrincipal: v.optional(
      v.intersect([
        RetiringPrincipalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The principal that is given permission to retire the grant by using <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_RetireGrant.html">RetireGrant</a> operation.',
          ),
        ),
      ]),
    ),
    constraints: v.optional(
      v.intersect([
        KmsGrantConstraintsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this structure to propose allowing <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a> in the grant only when the operation request includes the specified <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">encryption context</a>.',
          ),
        ),
      ]),
    ),
    issuingAccount: v.intersect([
      IssuingAccountSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Web Services account under which the grant was issued. The account is used to propose KMS grants issued by accounts other than the owner of the key.',
        ),
      ),
    ]),
  }),
  v.description(
    'A proposed grant configuration for a KMS key. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateGrant.html">CreateGrant</a>.',
  ),
)

export type KmsGrantConfiguration = v.InferOutput<typeof KmsGrantConfigurationSchema>

export const KmsGrantConfigurationsListSchema = v.array(KmsGrantConfigurationSchema)

export type KmsGrantConfigurationsList = v.InferOutput<typeof KmsGrantConfigurationsListSchema>

export const KmsKeyConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      keyPolicies: v.intersect([
        KmsKeyPoliciesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Resource policy configuration for the KMS key. The only valid value for the name of the key policy is <code>default</code>. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html#key-policy-default">Default key policy</a>.',
          ),
        ),
      ]),
      grants: v.intersect([
        KmsGrantConfigurationsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of proposed grant configurations for the KMS key. If the proposed grant configuration is for an existing key, the access preview uses the proposed list of grant configurations in place of the existing grants. Otherwise, the access preview uses the existing grants for the key.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Proposed access control configuration for a KMS key. You can propose a configuration for a new KMS key or an existing KMS key that you own by specifying the key policy and KMS grant configuration. If the configuration is for an existing key and you do not specify the key policy, the access preview uses the existing policy for the key. If the access preview is for a new resource and you do not specify the key policy, then the access preview uses the default key policy. The proposed key policy cannot be an empty string. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html#key-policy-default">Default key policy</a>. For more information about key policy limits, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/resource-limits.html">Resource quotas</a>.</p> <p/>',
  ),
)

export type KmsKeyConfiguration = v.InferOutput<typeof KmsKeyConfigurationSchema>

export const RdsDbClusterSnapshotAccountIdSchema = v.string()

export type RdsDbClusterSnapshotAccountId = v.InferOutput<
  typeof RdsDbClusterSnapshotAccountIdSchema
>

export const RdsDbClusterSnapshotAccountIdsListSchema = v.array(RdsDbClusterSnapshotAccountIdSchema)

export type RdsDbClusterSnapshotAccountIdsList = v.InferOutput<
  typeof RdsDbClusterSnapshotAccountIdsListSchema
>

export const RdsDbClusterSnapshotAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      accountIds: v.intersect([
        RdsDbClusterSnapshotAccountIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services account IDs that have access to the manual Amazon RDS DB cluster snapshot. If the value <code>all</code> is specified, then the Amazon RDS DB cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB cluster snapshot and you do not specify the <code>accountIds</code> in <code>RdsDbClusterSnapshotAttributeValue</code>, then the access preview uses the existing shared <code>accountIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>accountIds</code> in <code>RdsDbClusterSnapshotAttributeValue</code>, then the access preview considers the snapshot without any attributes.</p> </li> <li> <p>To propose deletion of existing shared <code>accountIds</code>, you can specify an empty list for <code>accountIds</code> in the <code>RdsDbClusterSnapshotAttributeValue</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The values for a manual Amazon RDS DB cluster snapshot attribute.'),
)

export type RdsDbClusterSnapshotAttributeValue = v.InferOutput<
  typeof RdsDbClusterSnapshotAttributeValueSchema
>

export const RdsDbClusterSnapshotAttributesMapSchema = v.record(
  v.string(),
  RdsDbClusterSnapshotAttributeValueSchema,
)

export type RdsDbClusterSnapshotAttributesMap = v.InferOutput<
  typeof RdsDbClusterSnapshotAttributesMapSchema
>

export const RdsDbClusterSnapshotKmsKeyIdSchema = v.string()

export type RdsDbClusterSnapshotKmsKeyId = v.InferOutput<typeof RdsDbClusterSnapshotKmsKeyIdSchema>

export const RdsDbClusterSnapshotConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        RdsDbClusterSnapshotAttributesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names and values of manual DB cluster snapshot attributes. Manual DB cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB cluster snapshot. The only valid value for <code>AttributeName</code> for the attribute map is <code>restore</code> ',
          ),
        ),
      ]),
      kmsKeyId: v.intersect([
        RdsDbClusterSnapshotKmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The KMS key identifier for an encrypted Amazon RDS DB cluster snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB cluster snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>kmsKeyId</code>, then the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The proposed access control configuration for an Amazon RDS DB cluster snapshot. You can propose a configuration for a new Amazon RDS DB cluster snapshot or an Amazon RDS DB cluster snapshot that you own by specifying the <code>RdsDbClusterSnapshotAttributeValue</code> and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ModifyDBClusterSnapshotAttribute.html">ModifyDBClusterSnapshotAttribute</a>.',
  ),
)

export type RdsDbClusterSnapshotConfiguration = v.InferOutput<
  typeof RdsDbClusterSnapshotConfigurationSchema
>

export const RdsDbSnapshotAccountIdSchema = v.string()

export type RdsDbSnapshotAccountId = v.InferOutput<typeof RdsDbSnapshotAccountIdSchema>

export const RdsDbSnapshotAccountIdsListSchema = v.array(RdsDbSnapshotAccountIdSchema)

export type RdsDbSnapshotAccountIdsList = v.InferOutput<typeof RdsDbSnapshotAccountIdsListSchema>

export const RdsDbSnapshotAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      accountIds: v.intersect([
        RdsDbSnapshotAccountIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services account IDs that have access to the manual Amazon RDS DB snapshot. If the value <code>all</code> is specified, then the Amazon RDS DB snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB snapshot and you do not specify the <code>accountIds</code> in <code>RdsDbSnapshotAttributeValue</code>, then the access preview uses the existing shared <code>accountIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>accountIds</code> in <code>RdsDbSnapshotAttributeValue</code>, then the access preview considers the snapshot without any attributes.</p> </li> <li> <p>To propose deletion of an existing shared <code>accountIds</code>, you can specify an empty list for <code>accountIds</code> in the <code>RdsDbSnapshotAttributeValue</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The name and values of a manual Amazon RDS DB snapshot attribute. Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot.',
  ),
)

export type RdsDbSnapshotAttributeValue = v.InferOutput<typeof RdsDbSnapshotAttributeValueSchema>

export const RdsDbSnapshotAttributesMapSchema = v.record(
  v.string(),
  RdsDbSnapshotAttributeValueSchema,
)

export type RdsDbSnapshotAttributesMap = v.InferOutput<typeof RdsDbSnapshotAttributesMapSchema>

export const RdsDbSnapshotKmsKeyIdSchema = v.string()

export type RdsDbSnapshotKmsKeyId = v.InferOutput<typeof RdsDbSnapshotKmsKeyIdSchema>

export const RdsDbSnapshotConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        RdsDbSnapshotAttributesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names and values of manual DB snapshot attributes. Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot. The only valid value for <code>attributeName</code> for the attribute map is restore.',
          ),
        ),
      ]),
      kmsKeyId: v.intersect([
        RdsDbSnapshotKmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The KMS key identifier for an encrypted Amazon RDS DB snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>kmsKeyId</code>, then the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The proposed access control configuration for an Amazon RDS DB snapshot. You can propose a configuration for a new Amazon RDS DB snapshot or an Amazon RDS DB snapshot that you own by specifying the <code>RdsDbSnapshotAttributeValue</code> and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ModifyDBSnapshotAttribute.html">ModifyDBSnapshotAttribute</a>.',
  ),
)

export type RdsDbSnapshotConfiguration = v.InferOutput<typeof RdsDbSnapshotConfigurationSchema>

export const SecretsManagerSecretKmsIdSchema = v.string()

export type SecretsManagerSecretKmsId = v.InferOutput<typeof SecretsManagerSecretKmsIdSchema>

export const SecretsManagerSecretPolicySchema = v.string()

export type SecretsManagerSecretPolicy = v.InferOutput<typeof SecretsManagerSecretPolicySchema>

export const SecretsManagerSecretConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      kmsKeyId: v.intersect([
        SecretsManagerSecretKmsIdSchema,
        v.pipe(v.any(), v.description('The proposed ARN, key ID, or alias of the KMS key.')),
      ]),
      secretPolicy: v.intersect([
        SecretsManagerSecretPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The proposed resource policy defining who can access or manage the secret.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration for a Secrets Manager secret. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_CreateSecret.html">CreateSecret</a>.</p> <p>You can propose a configuration for a new secret or an existing secret that you own by specifying the secret policy and optional KMS encryption key. If the configuration is for an existing secret and you do not specify the secret policy, the access preview uses the existing policy for the secret. If the access preview is for a new resource and you do not specify the policy, the access preview assumes a secret without a policy. To propose deletion of an existing policy, you can specify an empty string. If the proposed configuration is for a new secret and you do not specify the KMS key ID, the access preview uses the Amazon Web Services managed key <code>aws/secretsmanager</code>. If you specify an empty string for the KMS key ID, the access preview uses the Amazon Web Services managed key of the Amazon Web Services account. For more information about secret policy limits, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_limits.html">Quotas for Secrets Manager.</a>.</p>',
  ),
)

export type SecretsManagerSecretConfiguration = v.InferOutput<
  typeof SecretsManagerSecretConfigurationSchema
>

export const S3BucketPolicySchema = v.string()

export type S3BucketPolicy = v.InferOutput<typeof S3BucketPolicySchema>

export const AclPermissionSchema = v.picklist([
  'READ',
  'WRITE',
  'READ_ACP',
  'WRITE_ACP',
  'FULL_CONTROL',
])

export type AclPermission = v.InferOutput<typeof AclPermissionSchema>

export const AclCanonicalIdSchema = v.string()

export type AclCanonicalId = v.InferOutput<typeof AclCanonicalIdSchema>

export const AclUriSchema = v.string()

export type AclUri = v.InferOutput<typeof AclUriSchema>

export const AclGranteeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        AclCanonicalIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value specified is the canonical user ID of an Amazon Web Services account.',
          ),
        ),
      ]),
      uri: v.intersect([
        AclUriSchema,
        v.pipe(v.any(), v.description('Used for granting permissions to a predefined group.')),
      ]),
    }),
  ),
  v.description(
    'You specify each grantee as a type-value pair using one of these types. You can specify only one type of grantee. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketAcl.html">PutBucketAcl</a>.',
  ),
)

export type AclGrantee = v.InferOutput<typeof AclGranteeSchema>

export const S3BucketAclGrantConfigurationSchema = v.pipe(
  v.object({
    permission: v.intersect([
      AclPermissionSchema,
      v.pipe(v.any(), v.description('The permissions being granted.')),
    ]),
    grantee: v.intersect([
      AclGranteeSchema,
      v.pipe(v.any(), v.description('The grantee to whom you’re assigning access rights.')),
    ]),
  }),
  v.description(
    'A proposed access control list grant configuration for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#setting-acls">How to Specify an ACL</a>.',
  ),
)

export type S3BucketAclGrantConfiguration = v.InferOutput<
  typeof S3BucketAclGrantConfigurationSchema
>

export const S3BucketAclGrantConfigurationsListSchema = v.array(S3BucketAclGrantConfigurationSchema)

export type S3BucketAclGrantConfigurationsList = v.InferOutput<
  typeof S3BucketAclGrantConfigurationsListSchema
>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const S3PublicAccessBlockConfigurationSchema = v.pipe(
  v.object({
    ignorePublicAcls: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this bucket. ',
        ),
      ),
    ]),
    restrictPublicBuckets: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies whether Amazon S3 should restrict public bucket policies for this bucket. ',
        ),
      ),
    ]),
  }),
  v.description(
    'The <code>PublicAccessBlock</code> configuration to apply to this Amazon S3 bucket. If the proposed configuration is for an existing Amazon S3 bucket and the configuration is not specified, the access preview uses the existing setting. If the proposed configuration is for a new bucket and the configuration is not specified, the access preview uses <code>false</code>. If the proposed configuration is for a new access point or multi-region access point and the access point BPA configuration is not specified, the access preview uses <code>true</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-publicaccessblockconfiguration.html">PublicAccessBlockConfiguration</a>. ',
  ),
)

export type S3PublicAccessBlockConfiguration = v.InferOutput<
  typeof S3PublicAccessBlockConfigurationSchema
>

export const AccessPointPolicySchema = v.string()

export type AccessPointPolicy = v.InferOutput<typeof AccessPointPolicySchema>

export const VpcIdSchema = v.pipe(v.string(), v.regex(/vpc-([0-9a-f]){8}(([0-9a-f]){9})?/))

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const VpcConfigurationSchema = v.pipe(
  v.object({
    vpcId: v.intersect([
      VpcIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If this field is specified, this access point will only allow connections from the specified VPC ID. ',
        ),
      ),
    ]),
  }),
  v.description(
    'The proposed virtual private cloud (VPC) configuration for the Amazon S3 access point. VPC configuration does not apply to multi-region access points. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_VpcConfiguration.html">VpcConfiguration</a>. ',
  ),
)

export type VpcConfiguration = v.InferOutput<typeof VpcConfigurationSchema>

export const InternetConfigurationSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'This configuration sets the network origin for the Amazon S3 access point or multi-region access point to <code>Internet</code>.',
  ),
)

export type InternetConfiguration = v.InferOutput<typeof InternetConfigurationSchema>

export const NetworkOriginConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      vpcConfiguration: VpcConfigurationSchema,
      internetConfiguration: v.intersect([
        InternetConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for the Amazon S3 access point or multi-region access point with an <code>Internet</code> origin.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The proposed <code>InternetConfiguration</code> or <code>VpcConfiguration</code> to apply to the Amazon S3 access point. <code>VpcConfiguration</code> does not apply to multi-region access points. You can make the access point accessible from the internet, or you can specify that all requests made through that access point must originate from a specific virtual private cloud (VPC). You can specify only one type of network configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/creating-access-points.html">Creating access points</a>.',
  ),
)

export type NetworkOriginConfiguration = v.InferOutput<typeof NetworkOriginConfigurationSchema>

export const S3AccessPointConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      accessPointPolicy: v.intersect([
        AccessPointPolicySchema,
        v.pipe(v.any(), v.description('The access point or multi-region access point policy.')),
      ]),
      publicAccessBlock: v.intersect([
        S3PublicAccessBlockConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The proposed <code>S3PublicAccessBlock</code> configuration to apply to this Amazon S3 access point or multi-region access point.',
          ),
        ),
      ]),
      networkOrigin: v.intersect([
        NetworkOriginConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The proposed <code>Internet</code> and <code>VpcConfiguration</code> to apply to this Amazon S3 access point. <code>VpcConfiguration</code> does not apply to multi-region access points. If the access preview is for a new resource and neither is specified, the access preview uses <code>Internet</code> for the network origin. If the access preview is for an existing resource and neither is specified, the access preview uses the exiting network origin.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration for an Amazon S3 access point or multi-region access point for the bucket. You can propose up to 10 access points or multi-region access points per bucket. If the proposed Amazon S3 access point configuration is for an existing bucket, the access preview uses the proposed access point configuration in place of the existing access points. To propose an access point without a policy, you can provide an empty string as the access point policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/creating-access-points.html">Creating access points</a>. For more information about access point policy limits, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-points-restrictions-limitations.html">Access points restrictions and limitations</a>.',
  ),
)

export type S3AccessPointConfiguration = v.InferOutput<typeof S3AccessPointConfigurationSchema>

export const S3AccessPointConfigurationsMapSchema = v.record(
  v.string(),
  S3AccessPointConfigurationSchema,
)

export type S3AccessPointConfigurationsMap = v.InferOutput<
  typeof S3AccessPointConfigurationsMapSchema
>

export const S3BucketConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      bucketPolicy: v.intersect([
        S3BucketPolicySchema,
        v.pipe(v.any(), v.description('The proposed bucket policy for the Amazon S3 bucket.')),
      ]),
      bucketAclGrants: v.intersect([
        S3BucketAclGrantConfigurationsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The proposed list of ACL grants for the Amazon S3 bucket. You can propose up to 100 ACL grants per bucket. If the proposed grant configuration is for an existing bucket, the access preview uses the proposed list of grant configurations in place of the existing grants. Otherwise, the access preview uses the existing grants for the bucket.',
          ),
        ),
      ]),
      bucketPublicAccessBlock: v.intersect([
        S3PublicAccessBlockConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The proposed block public access configuration for the Amazon S3 bucket.'),
        ),
      ]),
      accessPoints: v.intersect([
        S3AccessPointConfigurationsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of Amazon S3 access points or multi-region access points for the bucket. You can propose up to 10 new access points per bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Proposed access control configuration for an Amazon S3 bucket. You can propose a configuration for a new Amazon S3 bucket or an existing Amazon S3 bucket that you own by specifying the Amazon S3 bucket policy, bucket ACLs, bucket BPA settings, Amazon S3 access points, and multi-region access points attached to the bucket. If the configuration is for an existing Amazon S3 bucket and you do not specify the Amazon S3 bucket policy, the access preview uses the existing policy attached to the bucket. If the access preview is for a new resource and you do not specify the Amazon S3 bucket policy, the access preview assumes a bucket without a policy. To propose deletion of an existing bucket policy, you can specify an empty string. For more information about bucket policy limits, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/example-bucket-policies.html">Bucket Policy Examples</a>.',
  ),
)

export type S3BucketConfiguration = v.InferOutput<typeof S3BucketConfigurationSchema>

export const SnsTopicPolicySchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(30720))

export type SnsTopicPolicy = v.InferOutput<typeof SnsTopicPolicySchema>

export const SnsTopicConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      topicPolicy: v.intersect([
        SnsTopicPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON policy text that defines who can access an Amazon SNS topic. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-access-policy-use-cases.html">Example cases for Amazon SNS access control</a> in the <i>Amazon SNS Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The proposed access control configuration for an Amazon SNS topic. You can propose a configuration for a new Amazon SNS topic or an existing Amazon SNS topic that you own by specifying the policy. If the configuration is for an existing Amazon SNS topic and you do not specify the Amazon SNS policy, then the access preview uses the existing Amazon SNS policy for the topic. If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon SNS topic without a policy. To propose deletion of an existing Amazon SNS topic policy, you can specify an empty string for the Amazon SNS policy. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Topic.html">Topic</a>.',
  ),
)

export type SnsTopicConfiguration = v.InferOutput<typeof SnsTopicConfigurationSchema>

export const SqsQueuePolicySchema = v.string()

export type SqsQueuePolicy = v.InferOutput<typeof SqsQueuePolicySchema>

export const SqsQueueConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      queuePolicy: v.intersect([
        SqsQueuePolicySchema,
        v.pipe(v.any(), v.description(' The proposed resource policy for the Amazon SQS queue. ')),
      ]),
    }),
  ),
  v.description(
    'The proposed access control configuration for an Amazon SQS queue. You can propose a configuration for a new Amazon SQS queue or an existing Amazon SQS queue that you own by specifying the Amazon SQS policy. If the configuration is for an existing Amazon SQS queue and you do not specify the Amazon SQS policy, the access preview uses the existing Amazon SQS policy for the queue. If the access preview is for a new resource and you do not specify the policy, the access preview assumes an Amazon SQS queue without a policy. To propose deletion of an existing Amazon SQS queue policy, you can specify an empty string for the Amazon SQS policy. For more information about Amazon SQS policy limits, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-policies.html">Quotas related to policies</a>.',
  ),
)

export type SqsQueueConfiguration = v.InferOutput<typeof SqsQueueConfigurationSchema>

export const ConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ebsSnapshot: v.intersect([
        EbsSnapshotConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The access control configuration is for an Amazon EBS volume snapshot.'),
        ),
      ]),
      ecrRepository: v.intersect([
        EcrRepositoryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The access control configuration is for an Amazon ECR repository.'),
        ),
      ]),
      iamRole: v.intersect([
        IamRoleConfigurationSchema,
        v.pipe(v.any(), v.description('The access control configuration is for an IAM role. ')),
      ]),
      efsFileSystem: v.intersect([
        EfsFileSystemConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The access control configuration is for an Amazon EFS file system.'),
        ),
      ]),
      kmsKey: v.intersect([
        KmsKeyConfigurationSchema,
        v.pipe(v.any(), v.description('The access control configuration is for a KMS key. ')),
      ]),
      rdsDbClusterSnapshot: v.intersect([
        RdsDbClusterSnapshotConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The access control configuration is for an Amazon RDS DB cluster snapshot.',
          ),
        ),
      ]),
      rdsDbSnapshot: v.intersect([
        RdsDbSnapshotConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The access control configuration is for an Amazon RDS DB snapshot.'),
        ),
      ]),
      secretsManagerSecret: v.intersect([
        SecretsManagerSecretConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The access control configuration is for a Secrets Manager secret.'),
        ),
      ]),
      s3Bucket: v.intersect([
        S3BucketConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The access control configuration is for an Amazon S3 Bucket. '),
        ),
      ]),
      snsTopic: v.intersect([
        SnsTopicConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The access control configuration is for an Amazon SNS topic'),
        ),
      ]),
      sqsQueue: v.intersect([
        SqsQueueConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The access control configuration is for an Amazon SQS queue. '),
        ),
      ]),
    }),
  ),
  v.description(
    'Access control configuration structures for your resource. You specify the configuration as a type-value pair. You can specify only one type of access control configuration.',
  ),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const AnalyzerArnSchema = v.pipe(
  v.string(),
  v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
)

export type AnalyzerArn = v.InferOutput<typeof AnalyzerArnSchema>

export const CreateAnalyzerResponseSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AnalyzerArnSchema,
        v.pipe(v.any(), v.description('The ARN of the analyzer that was created by the request.')),
      ]),
    }),
  ),
  v.description('The response to the request to create an analyzer.'),
)

export type CreateAnalyzerResponse = v.InferOutput<typeof CreateAnalyzerResponseSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Name = v.InferOutput<typeof NameSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const ValueListSchema = v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(20))

export type ValueList = v.InferOutput<typeof ValueListSchema>

export const CriterionSchema = v.pipe(
  v.partial(
    v.object({
      eq: v.intersect([
        ValueListSchema,
        v.pipe(
          v.any(),
          v.description('An "equals" operator to match for the filter used to create the rule.'),
        ),
      ]),
      neq: v.intersect([
        ValueListSchema,
        v.pipe(
          v.any(),
          v.description('A "not equals" operator to match for the filter used to create the rule.'),
        ),
      ]),
      contains: v.intersect([
        ValueListSchema,
        v.pipe(
          v.any(),
          v.description('A "contains" operator to match for the filter used to create the rule.'),
        ),
      ]),
      exists: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('An "exists" operator to match for the filter used to create the rule. '),
        ),
      ]),
    }),
  ),
  v.description(
    'The criteria to use in the filter that defines the archive rule. For more information on available filter keys, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a>.',
  ),
)

export type Criterion = v.InferOutput<typeof CriterionSchema>

export const FilterCriteriaMapSchema = v.record(v.string(), CriterionSchema)

export type FilterCriteriaMap = v.InferOutput<typeof FilterCriteriaMapSchema>

export const InlineArchiveRuleSchema = v.pipe(
  v.object({
    ruleName: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
    filter: v.intersect([
      FilterCriteriaMapSchema,
      v.pipe(v.any(), v.description('The condition and values for a criterion.')),
    ]),
  }),
  v.description(
    'An criterion statement in an archive rule. Each archive rule may have multiple criteria.',
  ),
)

export type InlineArchiveRule = v.InferOutput<typeof InlineArchiveRuleSchema>

export const ConfigurationsMapSchema = v.record(v.string(), ConfigurationSchema)

export type ConfigurationsMap = v.InferOutput<typeof ConfigurationsMapSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AccessPreviewStatusSchema = v.picklist(['COMPLETED', 'CREATING', 'FAILED'])

export type AccessPreviewStatus = v.InferOutput<typeof AccessPreviewStatusSchema>

export const AccessPreviewStatusReasonCodeSchema = v.picklist([
  'INTERNAL_ERROR',
  'INVALID_CONFIGURATION',
])

export type AccessPreviewStatusReasonCode = v.InferOutput<
  typeof AccessPreviewStatusReasonCodeSchema
>

export const AccessPreviewStatusReasonSchema = v.pipe(
  v.object({
    code: v.intersect([
      AccessPreviewStatusReasonCodeSchema,
      v.pipe(
        v.any(),
        v.description('The reason code for the current status of the access preview.'),
      ),
    ]),
  }),
  v.description(
    'Provides more details about the current status of the access preview. For example, if the creation of the access preview fails, a <code>Failed</code> status is returned. This failure can be due to an internal issue with the analysis or due to an invalid proposed resource configuration.',
  ),
)

export type AccessPreviewStatusReason = v.InferOutput<typeof AccessPreviewStatusReasonSchema>

export const AccessPreviewSchema = v.pipe(
  v.object({
    id: v.intersect([
      AccessPreviewIdSchema,
      v.pipe(v.any(), v.description('The unique ID for the access preview.')),
    ]),
    analyzerArn: v.intersect([
      AnalyzerArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the analyzer used to generate the access preview.'),
      ),
    ]),
    configurations: v.intersect([
      ConfigurationsMapSchema,
      v.pipe(
        v.any(),
        v.description('A map of resource ARNs for the proposed resource configuration.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the access preview was created.')),
    ]),
    status: v.intersect([
      AccessPreviewStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the access preview.</p> <ul> <li> <p> <code>Creating</code> - The access preview creation is in progress.</p> </li> <li> <p> <code>Completed</code> - The access preview is complete. You can preview findings for external access to the resource.</p> </li> <li> <p> <code>Failed</code> - The access preview creation has failed.</p> </li> </ul>',
        ),
      ),
    ]),
    statusReason: v.optional(
      v.intersect([
        AccessPreviewStatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Provides more details about the current status of the access preview.</p> <p>For example, if the creation of the access preview fails, a <code>Failed</code> status is returned. This failure can be due to an internal issue with the analysis or due to an invalid resource configuration.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains information about an access preview.'),
)

export type AccessPreview = v.InferOutput<typeof AccessPreviewSchema>

export const GetAccessPreviewResponseSchema = v.object({
  accessPreview: v.intersect([
    AccessPreviewSchema,
    v.pipe(v.any(), v.description('An object that contains information about the access preview.')),
  ]),
})

export type GetAccessPreviewResponse = v.InferOutput<typeof GetAccessPreviewResponseSchema>

export const ResourceArnSchema = v.pipe(v.string(), v.regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/))

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ResourceTypeSchema = v.picklist([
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
])

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ActionListSchema = v.array(StringSchema)

export type ActionList = v.InferOutput<typeof ActionListSchema>

export const SharedViaListSchema = v.array(StringSchema)

export type SharedViaList = v.InferOutput<typeof SharedViaListSchema>

export const FindingStatusSchema = v.picklist(['ACTIVE', 'ARCHIVED', 'RESOLVED'])

export type FindingStatus = v.InferOutput<typeof FindingStatusSchema>

export const AnalyzedResourceSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the resource that was analyzed.')),
    ]),
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(v.any(), v.description('The type of the resource that was analyzed.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the finding was created.')),
    ]),
    analyzedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the resource was analyzed.')),
    ]),
    updatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the finding was updated.')),
    ]),
    isPublic: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the policy that generated the finding grants public access to the resource.',
        ),
      ),
    ]),
    actions: v.optional(
      v.intersect([
        ActionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions that an external principal is granted permission to use by the policy that generated the finding.',
          ),
        ),
      ]),
    ),
    sharedVia: v.optional(
      v.intersect([
        SharedViaListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
          ),
        ),
      ]),
    ),
    status: v.optional(
      v.intersect([
        FindingStatusSchema,
        v.pipe(
          v.any(),
          v.description('The current status of the finding generated from the analyzed resource.'),
        ),
      ]),
    ),
    resourceOwnerAccount: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services account ID that owns the resource.')),
    ]),
    error: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('An error message.'))]),
    ),
  }),
  v.description('Contains details about the analyzed resource.'),
)

export type AnalyzedResource = v.InferOutput<typeof AnalyzedResourceSchema>

export const GetAnalyzedResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      resource: v.intersect([
        AnalyzedResourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>AnalyzedResource</code> object that contains information that IAM Access Analyzer found when it analyzed the resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response to the request.'),
)

export type GetAnalyzedResourceResponse = v.InferOutput<typeof GetAnalyzedResourceResponseSchema>

export const TypeSchema = v.picklist(['ACCOUNT', 'ORGANIZATION'])

export type Type = v.InferOutput<typeof TypeSchema>

export const TagsMapSchema = v.record(v.string(), StringSchema)

export type TagsMap = v.InferOutput<typeof TagsMapSchema>

export const AnalyzerStatusSchema = v.picklist(['ACTIVE', 'CREATING', 'DISABLED', 'FAILED'])

export type AnalyzerStatus = v.InferOutput<typeof AnalyzerStatusSchema>

export const ReasonCodeSchema = v.picklist([
  'AWS_SERVICE_ACCESS_DISABLED',
  'DELEGATED_ADMINISTRATOR_DEREGISTERED',
  'ORGANIZATION_DELETED',
  'SERVICE_LINKED_ROLE_CREATION_FAILED',
])

export type ReasonCode = v.InferOutput<typeof ReasonCodeSchema>

export const StatusReasonSchema = v.pipe(
  v.object({
    code: v.intersect([
      ReasonCodeSchema,
      v.pipe(v.any(), v.description('The reason code for the current status of the analyzer.')),
    ]),
  }),
  v.description(
    'Provides more details about the current status of the analyzer. For example, if the creation for the analyzer fails, a <code>Failed</code> status is returned. For an analyzer with organization as the type, this failure can be due to an issue with creating the service-linked roles required in the member accounts of the Amazon Web Services organization.',
  ),
)

export type StatusReason = v.InferOutput<typeof StatusReasonSchema>

export const AnalyzerSummarySchema = v.pipe(
  v.object({
    arn: v.intersect([
      AnalyzerArnSchema,
      v.pipe(v.any(), v.description('The ARN of the analyzer.')),
    ]),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the analyzer.'))]),
    type: v.intersect([
      TypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of analyzer, which corresponds to the zone of trust chosen for the analyzer.',
        ),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A timestamp for the time at which the analyzer was created.')),
    ]),
    lastResourceAnalyzed: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The resource that was most recently analyzed by the analyzer.'),
        ),
      ]),
    ),
    lastResourceAnalyzedAt: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the most recently analyzed resource was analyzed.'),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('The tags added to the analyzer.')),
      ]),
    ),
    status: v.intersect([
      AnalyzerStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the analyzer. An <code>Active</code> analyzer successfully monitors supported resources and generates new findings. The analyzer is <code>Disabled</code> when a user action, such as removing trusted access for Identity and Access Management Access Analyzer from Organizations, causes the analyzer to stop generating new findings. The status is <code>Creating</code> when the analyzer creation is in progress and <code>Failed</code> when the analyzer creation has failed. ',
        ),
      ),
    ]),
    statusReason: v.optional(
      v.intersect([
        StatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>statusReason</code> provides more details about the current status of the analyzer. For example, if the creation for the analyzer fails, a <code>Failed</code> status is returned. For an analyzer with organization as the type, this failure can be due to an issue with creating the service-linked roles required in the member accounts of the Amazon Web Services organization.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains information about the analyzer.'),
)

export type AnalyzerSummary = v.InferOutput<typeof AnalyzerSummarySchema>

export const GetAnalyzerResponseSchema = v.pipe(
  v.object({
    analyzer: v.intersect([
      AnalyzerSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'An <code>AnalyzerSummary</code> object that contains information about the analyzer.',
        ),
      ),
    ]),
  }),
  v.description('The response to the request.'),
)

export type GetAnalyzerResponse = v.InferOutput<typeof GetAnalyzerResponseSchema>

export const ArchiveRuleSummarySchema = v.pipe(
  v.object({
    ruleName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the archive rule.')),
    ]),
    filter: v.intersect([
      FilterCriteriaMapSchema,
      v.pipe(v.any(), v.description('A filter used to define the archive rule.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the archive rule was created.')),
    ]),
    updatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the archive rule was last updated.')),
    ]),
  }),
  v.description('Contains information about an archive rule.'),
)

export type ArchiveRuleSummary = v.InferOutput<typeof ArchiveRuleSummarySchema>

export const GetArchiveRuleResponseSchema = v.pipe(
  v.object({ archiveRule: ArchiveRuleSummarySchema }),
  v.description('The response to the request.'),
)

export type GetArchiveRuleResponse = v.InferOutput<typeof GetArchiveRuleResponseSchema>

export const FindingIdSchema = v.string()

export type FindingId = v.InferOutput<typeof FindingIdSchema>

export const PrincipalMapSchema = v.record(v.string(), StringSchema)

export type PrincipalMap = v.InferOutput<typeof PrincipalMapSchema>

export const ConditionKeyMapSchema = v.record(v.string(), StringSchema)

export type ConditionKeyMap = v.InferOutput<typeof ConditionKeyMapSchema>

export const FindingSourceTypeSchema = v.picklist([
  'POLICY',
  'BUCKET_ACL',
  'S3_ACCESS_POINT',
  'S3_ACCESS_POINT_ACCOUNT',
])

export type FindingSourceType = v.InferOutput<typeof FindingSourceTypeSchema>

export const FindingSourceDetailSchema = v.pipe(
  v.partial(
    v.object({
      accessPointArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the access point that generated the finding. The ARN format depends on whether the ARN represents an access point or a multi-region access point.',
          ),
        ),
      ]),
      accessPointAccount: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The account of the cross-account access point that generated the finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Includes details about how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
  ),
)

export type FindingSourceDetail = v.InferOutput<typeof FindingSourceDetailSchema>

export const FindingSourceSchema = v.pipe(
  v.object({
    type: v.intersect([
      FindingSourceTypeSchema,
      v.pipe(v.any(), v.description('Indicates the type of access that generated the finding.')),
    ]),
    detail: v.optional(
      v.intersect([
        FindingSourceDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Includes details about how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The source of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
  ),
)

export type FindingSource = v.InferOutput<typeof FindingSourceSchema>

export const FindingSourceListSchema = v.array(FindingSourceSchema)

export type FindingSourceList = v.InferOutput<typeof FindingSourceListSchema>

export const FindingSchema = v.pipe(
  v.object({
    id: v.intersect([FindingIdSchema, v.pipe(v.any(), v.description('The ID of the finding.'))]),
    principal: v.optional(
      v.intersect([
        PrincipalMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The external principal that access to a resource within the zone of trust.',
          ),
        ),
      ]),
    ),
    action: v.optional(
      v.intersect([
        ActionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action in the analyzed policy statement that an external principal has permission to use.',
          ),
        ),
      ]),
    ),
    resource: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource that an external principal has access to.')),
      ]),
    ),
    isPublic: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the policy that generated the finding allows public access to the resource.',
          ),
        ),
      ]),
    ),
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(v.any(), v.description('The type of the resource identified in the finding.')),
    ]),
    condition: v.intersect([
      ConditionKeyMapSchema,
      v.pipe(
        v.any(),
        v.description('The condition in the analyzed policy statement that resulted in a finding.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the finding was generated.')),
    ]),
    analyzedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the resource was analyzed.')),
    ]),
    updatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the finding was updated.')),
    ]),
    status: v.intersect([
      FindingStatusSchema,
      v.pipe(v.any(), v.description('The current status of the finding.')),
    ]),
    resourceOwnerAccount: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services account ID that owns the resource.')),
    ]),
    error: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('An error.'))])),
    sources: v.optional(
      v.intersect([
        FindingSourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains information about a finding.'),
)

export type Finding = v.InferOutput<typeof FindingSchema>

export const GetFindingResponseSchema = v.pipe(
  v.partial(
    v.object({
      finding: v.intersect([
        FindingSchema,
        v.pipe(
          v.any(),
          v.description('A <code>finding</code> object that contains finding details.'),
        ),
      ]),
    }),
  ),
  v.description('The response to the request.'),
)

export type GetFindingResponse = v.InferOutput<typeof GetFindingResponseSchema>

export const JobIdSchema = v.string()

export type JobId = v.InferOutput<typeof JobIdSchema>

export const JobStatusSchema = v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'CANCELED'])

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const JobErrorCodeSchema = v.picklist([
  'AUTHORIZATION_ERROR',
  'RESOURCE_NOT_FOUND_ERROR',
  'SERVICE_QUOTA_EXCEEDED_ERROR',
  'SERVICE_ERROR',
])

export type JobErrorCode = v.InferOutput<typeof JobErrorCodeSchema>

export const JobErrorSchema = v.pipe(
  v.object({
    code: v.intersect([JobErrorCodeSchema, v.pipe(v.any(), v.description('The job error code.'))]),
    message: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specific information about the error. For example, which service quota was exceeded or which resource was not found.',
        ),
      ),
    ]),
  }),
  v.description('Contains the details about the policy generation error.'),
)

export type JobError = v.InferOutput<typeof JobErrorSchema>

export const JobDetailsSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
        ),
      ),
    ]),
    status: v.intersect([
      JobStatusSchema,
      v.pipe(v.any(), v.description('The status of the job request.')),
    ]),
    startedOn: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A timestamp of when the job was started.')),
    ]),
    completedOn: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('A timestamp of when the job was completed.')),
      ]),
    ),
    jobError: v.optional(
      v.intersect([
        JobErrorSchema,
        v.pipe(v.any(), v.description('The job error for the policy generation request.')),
      ]),
    ),
  }),
  v.description('Contains details about the policy generation request.'),
)

export type JobDetails = v.InferOutput<typeof JobDetailsSchema>

export const GeneratedPolicySchema = v.pipe(
  v.object({
    policy: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The text to use as the content for the new policy. The policy is created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreatePolicy.html">CreatePolicy</a> action.',
        ),
      ),
    ]),
  }),
  v.description('Contains the text for the generated policy.'),
)

export type GeneratedPolicy = v.InferOutput<typeof GeneratedPolicySchema>

export const GeneratedPolicyListSchema = v.array(GeneratedPolicySchema)

export type GeneratedPolicyList = v.InferOutput<typeof GeneratedPolicyListSchema>

export const GeneratedPolicyResultSchema = v.pipe(
  v.object({
    properties: v.pipe(
      v.any(),
      v.description(
        'A <code>GeneratedPolicyProperties</code> object that contains properties of the generated policy.',
      ),
    ),
    generatedPolicies: v.optional(
      v.intersect([
        GeneratedPolicyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The text to use as the content for the new policy. The policy is created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreatePolicy.html">CreatePolicy</a> action.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the text for the generated policy and its details.'),
)

export type GeneratedPolicyResult = v.InferOutput<typeof GeneratedPolicyResultSchema>

export const GetGeneratedPolicyResponseSchema = v.object({
  jobDetails: v.intersect([
    JobDetailsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <code>GeneratedPolicyDetails</code> object that contains details about the generated policy.',
      ),
    ),
  ]),
  generatedPolicyResult: v.intersect([
    GeneratedPolicyResultSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <code>GeneratedPolicyResult</code> object that contains the generated policies and associated details.',
      ),
    ),
  ]),
})

export type GetGeneratedPolicyResponse = v.InferOutput<typeof GetGeneratedPolicyResponseSchema>

export const AccessPreviewFindingIdSchema = v.string()

export type AccessPreviewFindingId = v.InferOutput<typeof AccessPreviewFindingIdSchema>

export const FindingChangeTypeSchema = v.picklist(['CHANGED', 'NEW', 'UNCHANGED'])

export type FindingChangeType = v.InferOutput<typeof FindingChangeTypeSchema>

export const AccessPreviewFindingSchema = v.pipe(
  v.object({
    id: v.intersect([
      AccessPreviewFindingIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the access preview finding. This ID uniquely identifies the element in the list of access preview findings and is not related to the finding ID in Access Analyzer.',
        ),
      ),
    ]),
    existingFindingId: v.optional(
      v.intersect([
        FindingIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The existing ID of the finding in IAM Access Analyzer, provided only for existing findings.',
          ),
        ),
      ]),
    ),
    existingFindingStatus: v.optional(
      v.intersect([
        FindingStatusSchema,
        v.pipe(
          v.any(),
          v.description('The existing status of the finding, provided only for existing findings.'),
        ),
      ]),
    ),
    principal: v.optional(
      v.intersect([
        PrincipalMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The external principal that has access to a resource within the zone of trust.',
          ),
        ),
      ]),
    ),
    action: v.optional(
      v.intersect([
        ActionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action in the analyzed policy statement that an external principal has permission to perform.',
          ),
        ),
      ]),
    ),
    condition: v.optional(
      v.intersect([
        ConditionKeyMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The condition in the analyzed policy statement that resulted in a finding.',
          ),
        ),
      ]),
    ),
    resource: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource that an external principal has access to. This is the resource associated with the access preview.',
          ),
        ),
      ]),
    ),
    isPublic: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the policy that generated the finding allows public access to the resource.',
          ),
        ),
      ]),
    ),
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of the resource that can be accessed in the finding.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the access preview finding was created.')),
    ]),
    changeType: v.intersect([
      FindingChangeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Provides context on how the access preview finding compares to existing access identified in IAM Access Analyzer.</p> <ul> <li> <p> <code>New</code> - The finding is for newly-introduced access.</p> </li> <li> <p> <code>Unchanged</code> - The preview finding is an existing finding that would remain unchanged.</p> </li> <li> <p> <code>Changed</code> - The preview finding is an existing finding with a change in status.</p> </li> </ul> <p>For example, a <code>Changed</code> finding with preview status <code>Resolved</code> and existing status <code>Active</code> indicates the existing <code>Active</code> finding would become <code>Resolved</code> as a result of the proposed permissions change.</p>',
        ),
      ),
    ]),
    status: v.intersect([
      FindingStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The preview status of the finding. This is what the status of the finding would be after permissions deployment. For example, a <code>Changed</code> finding with preview status <code>Resolved</code> and existing status <code>Active</code> indicates the existing <code>Active</code> finding would become <code>Resolved</code> as a result of the proposed permissions change.',
        ),
      ),
    ]),
    resourceOwnerAccount: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
        ),
      ),
    ]),
    error: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('An error.'))])),
    sources: v.optional(
      v.intersect([
        FindingSourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An access preview finding generated by the access preview.'),
)

export type AccessPreviewFinding = v.InferOutput<typeof AccessPreviewFindingSchema>

export const AccessPreviewFindingsListSchema = v.array(AccessPreviewFindingSchema)

export type AccessPreviewFindingsList = v.InferOutput<typeof AccessPreviewFindingsListSchema>

export const TokenSchema = v.string()

export type Token = v.InferOutput<typeof TokenSchema>

export const ListAccessPreviewFindingsResponseSchema = v.object({
  findings: v.intersect([
    AccessPreviewFindingsListSchema,
    v.pipe(
      v.any(),
      v.description('A list of access preview findings that match the specified filter criteria.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
    ]),
  ),
})

export type ListAccessPreviewFindingsResponse = v.InferOutput<
  typeof ListAccessPreviewFindingsResponseSchema
>

export const AccessPreviewSummarySchema = v.pipe(
  v.object({
    id: v.intersect([
      AccessPreviewIdSchema,
      v.pipe(v.any(), v.description('The unique ID for the access preview.')),
    ]),
    analyzerArn: v.intersect([
      AnalyzerArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the analyzer used to generate the access preview.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the access preview was created.')),
    ]),
    status: v.intersect([
      AccessPreviewStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the access preview.</p> <ul> <li> <p> <code>Creating</code> - The access preview creation is in progress.</p> </li> <li> <p> <code>Completed</code> - The access preview is complete and previews the findings for external access to the resource.</p> </li> <li> <p> <code>Failed</code> - The access preview creation has failed.</p> </li> </ul>',
        ),
      ),
    ]),
    statusReason: v.optional(AccessPreviewStatusReasonSchema),
  }),
  v.description('Contains a summary of information about an access preview.'),
)

export type AccessPreviewSummary = v.InferOutput<typeof AccessPreviewSummarySchema>

export const AccessPreviewsListSchema = v.array(AccessPreviewSummarySchema)

export type AccessPreviewsList = v.InferOutput<typeof AccessPreviewsListSchema>

export const ListAccessPreviewsResponseSchema = v.object({
  accessPreviews: v.intersect([
    AccessPreviewsListSchema,
    v.pipe(v.any(), v.description('A list of access previews retrieved for the analyzer.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
    ]),
  ),
})

export type ListAccessPreviewsResponse = v.InferOutput<typeof ListAccessPreviewsResponseSchema>

export const AnalyzedResourceSummarySchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the analyzed resource.')),
    ]),
    resourceOwnerAccount: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services account ID that owns the resource.')),
    ]),
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(v.any(), v.description('The type of resource that was analyzed.')),
    ]),
  }),
  v.description('Contains the ARN of the analyzed resource.'),
)

export type AnalyzedResourceSummary = v.InferOutput<typeof AnalyzedResourceSummarySchema>

export const AnalyzedResourcesListSchema = v.array(AnalyzedResourceSummarySchema)

export type AnalyzedResourcesList = v.InferOutput<typeof AnalyzedResourcesListSchema>

export const ListAnalyzedResourcesResponseSchema = v.pipe(
  v.object({
    analyzedResources: v.intersect([
      AnalyzedResourcesListSchema,
      v.pipe(v.any(), v.description('A list of resources that were analyzed.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
      ]),
    ),
  }),
  v.description('The response to the request.'),
)

export type ListAnalyzedResourcesResponse = v.InferOutput<
  typeof ListAnalyzedResourcesResponseSchema
>

export const AnalyzersListSchema = v.array(AnalyzerSummarySchema)

export type AnalyzersList = v.InferOutput<typeof AnalyzersListSchema>

export const ListAnalyzersResponseSchema = v.pipe(
  v.object({
    analyzers: v.intersect([
      AnalyzersListSchema,
      v.pipe(v.any(), v.description('The analyzers retrieved.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
      ]),
    ),
  }),
  v.description('The response to the request.'),
)

export type ListAnalyzersResponse = v.InferOutput<typeof ListAnalyzersResponseSchema>

export const ArchiveRulesListSchema = v.array(ArchiveRuleSummarySchema)

export type ArchiveRulesList = v.InferOutput<typeof ArchiveRulesListSchema>

export const ListArchiveRulesResponseSchema = v.pipe(
  v.object({
    archiveRules: v.intersect([
      ArchiveRulesListSchema,
      v.pipe(v.any(), v.description('A list of archive rules created for the specified analyzer.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
      ]),
    ),
  }),
  v.description('The response to the request.'),
)

export type ListArchiveRulesResponse = v.InferOutput<typeof ListArchiveRulesResponseSchema>

export const FindingSummarySchema = v.pipe(
  v.object({
    id: v.intersect([FindingIdSchema, v.pipe(v.any(), v.description('The ID of the finding.'))]),
    principal: v.optional(
      v.intersect([
        PrincipalMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The external principal that has access to a resource within the zone of trust.',
          ),
        ),
      ]),
    ),
    action: v.optional(
      v.intersect([
        ActionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action in the analyzed policy statement that an external principal has permission to use.',
          ),
        ),
      ]),
    ),
    resource: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource that the external principal has access to.')),
      ]),
    ),
    isPublic: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the finding reports a resource that has a policy that allows public access.',
          ),
        ),
      ]),
    ),
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of the resource that the external principal has access to.'),
      ),
    ]),
    condition: v.intersect([
      ConditionKeyMapSchema,
      v.pipe(
        v.any(),
        v.description('The condition in the analyzed policy statement that resulted in a finding.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the finding was created.')),
    ]),
    analyzedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time at which the resource-based policy that generated the finding was analyzed.',
        ),
      ),
    ]),
    updatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the finding was most recently updated.')),
    ]),
    status: v.intersect([
      FindingStatusSchema,
      v.pipe(v.any(), v.description('The status of the finding.')),
    ]),
    resourceOwnerAccount: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services account ID that owns the resource.')),
    ]),
    error: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error that resulted in an Error finding.')),
      ]),
    ),
    sources: v.optional(
      v.intersect([
        FindingSourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains information about a finding.'),
)

export type FindingSummary = v.InferOutput<typeof FindingSummarySchema>

export const FindingsListSchema = v.array(FindingSummarySchema)

export type FindingsList = v.InferOutput<typeof FindingsListSchema>

export const ListFindingsResponseSchema = v.pipe(
  v.object({
    findings: v.intersect([
      FindingsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of findings retrieved from the analyzer that match the filter criteria specified, if any.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
      ]),
    ),
  }),
  v.description('The response to the request.'),
)

export type ListFindingsResponse = v.InferOutput<typeof ListFindingsResponseSchema>

export const OrderBySchema = v.picklist(['ASC', 'DESC'])

export type OrderBy = v.InferOutput<typeof OrderBySchema>

export const PrincipalArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]*:iam::[^:]*:(role|user)\/.{1,576}/),
)

export type PrincipalArn = v.InferOutput<typeof PrincipalArnSchema>

export const PolicyGenerationSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
        ),
      ),
    ]),
    principalArn: v.intersect([
      PrincipalArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM entity (user or role) for which you are generating a policy.',
        ),
      ),
    ]),
    status: v.intersect([
      JobStatusSchema,
      v.pipe(v.any(), v.description('The status of the policy generation request.')),
    ]),
    startedOn: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A timestamp of when the policy generation started.')),
    ]),
    completedOn: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('A timestamp of when the policy generation was completed.')),
      ]),
    ),
  }),
  v.description('Contains details about the policy generation status and properties.'),
)

export type PolicyGeneration = v.InferOutput<typeof PolicyGenerationSchema>

export const PolicyGenerationListSchema = v.array(PolicyGenerationSchema)

export type PolicyGenerationList = v.InferOutput<typeof PolicyGenerationListSchema>

export const ListPolicyGenerationsResponseSchema = v.object({
  policyGenerations: v.intersect([
    PolicyGenerationListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <code>PolicyGeneration</code> object that contains details about the generated policy.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
    ]),
  ),
})

export type ListPolicyGenerationsResponse = v.InferOutput<
  typeof ListPolicyGenerationsResponseSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('The tags that are applied to the specified resource.')),
      ]),
    }),
  ),
  v.description('The response to the request.'),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const StartPolicyGenerationResponseSchema = v.object({
  jobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
      ),
    ),
  ]),
})

export type StartPolicyGenerationResponse = v.InferOutput<
  typeof StartPolicyGenerationResponseSchema
>

export const CloudTrailArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]*:cloudtrail:[^:]*:[^:]*:trail\/.{1,576}/),
)

export type CloudTrailArn = v.InferOutput<typeof CloudTrailArnSchema>

export const RegionListSchema = v.array(StringSchema)

export type RegionList = v.InferOutput<typeof RegionListSchema>

export const TrailSchema = v.pipe(
  v.object({
    cloudTrailArn: v.intersect([
      CloudTrailArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the ARN of the trail. The format of a trail ARN is <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code>.',
        ),
      ),
    ]),
    regions: v.optional(
      v.intersect([
        RegionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of regions to get CloudTrail data from and analyze to generate a policy.',
          ),
        ),
      ]),
    ),
    allRegions: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Possible values are <code>true</code> or <code>false</code>. If set to <code>true</code>, IAM Access Analyzer retrieves CloudTrail data from all regions to analyze and generate a policy.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains details about the CloudTrail trail being analyzed to generate a policy.'),
)

export type Trail = v.InferOutput<typeof TrailSchema>

export const TrailListSchema = v.array(TrailSchema)

export type TrailList = v.InferOutput<typeof TrailListSchema>

export const RoleArnSchema = v.pipe(v.string(), v.regex(/arn:[^:]*:iam::[^:]*:role\/.{1,576}/))

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response to the request.'),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response to the request.'),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const ValidatePolicyFindingTypeSchema = v.picklist([
  'ERROR',
  'SECURITY_WARNING',
  'SUGGESTION',
  'WARNING',
])

export type ValidatePolicyFindingType = v.InferOutput<typeof ValidatePolicyFindingTypeSchema>

export const IssueCodeSchema = v.string()

export type IssueCode = v.InferOutput<typeof IssueCodeSchema>

export const LearnMoreLinkSchema = v.string()

export type LearnMoreLink = v.InferOutput<typeof LearnMoreLinkSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const SubstringSchema = v.pipe(
  v.object({
    start: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The start index of the substring, starting from 0.')),
    ]),
    length: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The length of the substring.')),
    ]),
  }),
  v.description('A reference to a substring of a literal string in a JSON document.'),
)

export type Substring = v.InferOutput<typeof SubstringSchema>

export const PathElementSchema = v.pipe(
  v.partial(
    v.object({
      index: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Refers to an index in a JSON array.')),
      ]),
      key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Refers to a key in a JSON object.')),
      ]),
      substring: v.intersect([
        SubstringSchema,
        v.pipe(
          v.any(),
          v.description('Refers to a substring of a literal string in a JSON object.'),
        ),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Refers to the value associated with a given key in a JSON object.'),
        ),
      ]),
    }),
  ),
  v.description('A single element in a path through the JSON representation of a policy.'),
)

export type PathElement = v.InferOutput<typeof PathElementSchema>

export const PathElementListSchema = v.array(PathElementSchema)

export type PathElementList = v.InferOutput<typeof PathElementListSchema>

export const PositionSchema = v.pipe(
  v.object({
    line: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The line of the position, starting from 1.')),
    ]),
    column: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The column of the position, starting from 0.')),
    ]),
    offset: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The offset within the policy that corresponds to the position, starting from 0.',
        ),
      ),
    ]),
  }),
  v.description('A position in a policy.'),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const SpanSchema = v.pipe(
  v.object({
    start: v.intersect([
      PositionSchema,
      v.pipe(v.any(), v.description('The start position of the span (inclusive).')),
    ]),
    end: v.intersect([
      PositionSchema,
      v.pipe(v.any(), v.description('The end position of the span (exclusive).')),
    ]),
  }),
  v.description(
    'A span in a policy. The span consists of a start position (inclusive) and end position (exclusive).',
  ),
)

export type Span = v.InferOutput<typeof SpanSchema>

export const LocationSchema = v.pipe(
  v.object({
    path: v.intersect([
      PathElementListSchema,
      v.pipe(
        v.any(),
        v.description('A path in a policy, represented as a sequence of path elements.'),
      ),
    ]),
    span: v.intersect([SpanSchema, v.pipe(v.any(), v.description('A span in a policy.'))]),
  }),
  v.description(
    'A location in a policy that is represented as a path through the JSON representation and a corresponding span.',
  ),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const LocationListSchema = v.array(LocationSchema)

export type LocationList = v.InferOutput<typeof LocationListSchema>

export const ValidatePolicyFindingSchema = v.pipe(
  v.object({
    findingDetails: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A localized message that explains the finding and provides guidance on how to address it.',
        ),
      ),
    ]),
    findingType: v.intersect([
      ValidatePolicyFindingTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The impact of the finding.</p> <p>Security warnings report when the policy allows access that we consider overly permissive.</p> <p>Errors report when a part of the policy is not functional.</p> <p>Warnings report non-security issues when a policy does not conform to policy writing best practices.</p> <p>Suggestions recommend stylistic improvements in the policy that do not impact access.</p>',
        ),
      ),
    ]),
    issueCode: v.intersect([
      IssueCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The issue code provides an identifier of the issue associated with this finding.',
        ),
      ),
    ]),
    learnMoreLink: v.intersect([
      LearnMoreLinkSchema,
      v.pipe(
        v.any(),
        v.description('A link to additional documentation about the type of finding.'),
      ),
    ]),
    locations: v.intersect([
      LocationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of locations in the policy document that are related to the finding. The issue code provides a summary of an issue identified by the finding.',
        ),
      ),
    ]),
  }),
  v.description(
    'A finding in a policy. Each finding is an actionable recommendation that can be used to improve the policy.',
  ),
)

export type ValidatePolicyFinding = v.InferOutput<typeof ValidatePolicyFindingSchema>

export const ValidatePolicyFindingListSchema = v.array(ValidatePolicyFindingSchema)

export type ValidatePolicyFindingList = v.InferOutput<typeof ValidatePolicyFindingListSchema>

export const ValidatePolicyResponseSchema = v.object({
  findings: v.intersect([
    ValidatePolicyFindingListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of findings in a policy returned by IAM Access Analyzer based on its suite of policy checks.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
    ]),
  ),
})

export type ValidatePolicyResponse = v.InferOutput<typeof ValidatePolicyResponseSchema>

export const AccessPointArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]*:s3:[^:]*:[^:]*:accesspoint\/.*/),
)

export type AccessPointArn = v.InferOutput<typeof AccessPointArnSchema>

export const ApplyArchiveRuleRequestSchema = v.pipe(
  v.object({
    analyzerArn: v.intersect([
      AnalyzerArnSchema,
      v.pipe(v.any(), v.description('The Amazon resource name (ARN) of the analyzer.')),
    ]),
    ruleName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the rule to apply.')),
    ]),
    clientToken: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('A client token.'))]),
    ),
  }),
  v.description('Retroactively applies an archive rule.'),
)

export type ApplyArchiveRuleRequest = v.InferOutput<typeof ApplyArchiveRuleRequestSchema>

export const CancelPolicyGenerationRequestSchema = v.partial(v.object({}))

export type CancelPolicyGenerationRequest = v.InferOutput<
  typeof CancelPolicyGenerationRequestSchema
>

export const CloudTrailDetailsSchema = v.pipe(
  v.object({
    trails: v.intersect([
      TrailListSchema,
      v.pipe(
        v.any(),
        v.description('A <code>Trail</code> object that contains settings for a trail.'),
      ),
    ]),
    accessRole: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and service last accessed information.',
        ),
      ),
    ]),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
        ),
      ),
    ]),
    endTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains information about CloudTrail access.'),
)

export type CloudTrailDetails = v.InferOutput<typeof CloudTrailDetailsSchema>

export const TrailPropertiesSchema = v.pipe(
  v.object({
    cloudTrailArn: v.intersect([
      CloudTrailArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the ARN of the trail. The format of a trail ARN is <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code>.',
        ),
      ),
    ]),
    regions: v.optional(
      v.intersect([
        RegionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of regions to get CloudTrail data from and analyze to generate a policy.',
          ),
        ),
      ]),
    ),
    allRegions: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Possible values are <code>true</code> or <code>false</code>. If set to <code>true</code>, IAM Access Analyzer retrieves CloudTrail data from all regions to analyze and generate a policy.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains details about the CloudTrail trail being analyzed to generate a policy.'),
)

export type TrailProperties = v.InferOutput<typeof TrailPropertiesSchema>

export const TrailPropertiesListSchema = v.array(TrailPropertiesSchema)

export type TrailPropertiesList = v.InferOutput<typeof TrailPropertiesListSchema>

export const CloudTrailPropertiesSchema = v.pipe(
  v.object({
    trailProperties: v.intersect([
      TrailPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>TrailProperties</code> object that contains settings for trail properties.',
        ),
      ),
    ]),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
        ),
      ),
    ]),
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
        ),
      ),
    ]),
  }),
  v.description('Contains information about CloudTrail access.'),
)

export type CloudTrailProperties = v.InferOutput<typeof CloudTrailPropertiesSchema>

export const ConfigurationsMapKeySchema = v.string()

export type ConfigurationsMapKey = v.InferOutput<typeof ConfigurationsMapKeySchema>

export const CreateAccessPreviewRequestSchema = v.object({
  analyzerArn: v.intersect([
    AnalyzerArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
      ),
    ),
  ]),
  configurations: v.intersect([
    ConfigurationsMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('A client token.'))]),
  ),
})

export type CreateAccessPreviewRequest = v.InferOutput<typeof CreateAccessPreviewRequestSchema>

export const InlineArchiveRulesListSchema = v.array(InlineArchiveRuleSchema)

export type InlineArchiveRulesList = v.InferOutput<typeof InlineArchiveRulesListSchema>

export const CreateAnalyzerRequestSchema = v.pipe(
  v.object({
    analyzerName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the analyzer to create.')),
    ]),
    type: v.intersect([
      TypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
        ),
      ),
    ]),
    archiveRules: v.optional(
      v.intersect([
        InlineArchiveRulesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('The tags to apply to the analyzer.')),
      ]),
    ),
    clientToken: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('A client token.'))]),
    ),
  }),
  v.description('Creates an analyzer.'),
)

export type CreateAnalyzerRequest = v.InferOutput<typeof CreateAnalyzerRequestSchema>

export const CreateArchiveRuleRequestSchema = v.pipe(
  v.object({
    ruleName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the rule to create.')),
    ]),
    filter: v.intersect([
      FilterCriteriaMapSchema,
      v.pipe(v.any(), v.description('The criteria for the rule.')),
    ]),
    clientToken: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('A client token.'))]),
    ),
  }),
  v.description('Creates an archive rule.'),
)

export type CreateArchiveRuleRequest = v.InferOutput<typeof CreateArchiveRuleRequestSchema>

export const DeleteAnalyzerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deletes an analyzer.'),
)

export type DeleteAnalyzerRequest = v.InferOutput<typeof DeleteAnalyzerRequestSchema>

export const DeleteArchiveRuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deletes an archive rule.'),
)

export type DeleteArchiveRuleRequest = v.InferOutput<typeof DeleteArchiveRuleRequestSchema>

export const FindingIdListSchema = v.array(FindingIdSchema)

export type FindingIdList = v.InferOutput<typeof FindingIdListSchema>

export const FindingStatusUpdateSchema = v.picklist(['ACTIVE', 'ARCHIVED'])

export type FindingStatusUpdate = v.InferOutput<typeof FindingStatusUpdateSchema>

export const GeneratedPolicyPropertiesSchema = v.pipe(
  v.object({
    isComplete: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This value is set to <code>true</code> if the generated policy contains all possible actions for a service that IAM Access Analyzer identified from the CloudTrail trail that you specified, and <code>false</code> otherwise.',
          ),
        ),
      ]),
    ),
    principalArn: v.intersect([
      PrincipalArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM entity (user or role) for which you are generating a policy.',
        ),
      ),
    ]),
    cloudTrailProperties: v.optional(
      v.intersect([
        CloudTrailPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('Lists details about the <code>Trail</code> used to generated policy.'),
        ),
      ]),
    ),
  }),
  v.description('Contains the generated policy details.'),
)

export type GeneratedPolicyProperties = v.InferOutput<typeof GeneratedPolicyPropertiesSchema>

export const GetAccessPreviewRequestSchema = v.partial(v.object({}))

export type GetAccessPreviewRequest = v.InferOutput<typeof GetAccessPreviewRequestSchema>

export const GetAnalyzedResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Retrieves an analyzed resource.'),
)

export type GetAnalyzedResourceRequest = v.InferOutput<typeof GetAnalyzedResourceRequestSchema>

export const GetAnalyzerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Retrieves an analyzer.'),
)

export type GetAnalyzerRequest = v.InferOutput<typeof GetAnalyzerRequestSchema>

export const GetArchiveRuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Retrieves an archive rule.'),
)

export type GetArchiveRuleRequest = v.InferOutput<typeof GetArchiveRuleRequestSchema>

export const GetFindingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Retrieves a finding.'),
)

export type GetFindingRequest = v.InferOutput<typeof GetFindingRequestSchema>

export const GetGeneratedPolicyRequestSchema = v.partial(v.object({}))

export type GetGeneratedPolicyRequest = v.InferOutput<typeof GetGeneratedPolicyRequestSchema>

export const KmsConstraintsKeySchema = v.string()

export type KmsConstraintsKey = v.InferOutput<typeof KmsConstraintsKeySchema>

export const ListAccessPreviewFindingsRequestSchema = v.object({
  analyzerArn: v.intersect([
    AnalyzerArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
      ),
    ),
  ]),
  filter: v.optional(
    v.intersect([
      FilterCriteriaMapSchema,
      v.pipe(v.any(), v.description('Criteria to filter the returned findings.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  ),
})

export type ListAccessPreviewFindingsRequest = v.InferOutput<
  typeof ListAccessPreviewFindingsRequestSchema
>

export const ListAccessPreviewsRequestSchema = v.partial(v.object({}))

export type ListAccessPreviewsRequest = v.InferOutput<typeof ListAccessPreviewsRequestSchema>

export const ListAnalyzedResourcesRequestSchema = v.pipe(
  v.object({
    analyzerArn: v.intersect([
      AnalyzerArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
        ),
      ),
    ]),
    resourceType: v.optional(
      v.intersect([ResourceTypeSchema, v.pipe(v.any(), v.description('The type of resource.'))]),
    ),
    nextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
      ]),
    ),
  }),
  v.description('Retrieves a list of resources that have been analyzed.'),
)

export type ListAnalyzedResourcesRequest = v.InferOutput<typeof ListAnalyzedResourcesRequestSchema>

export const ListAnalyzersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Retrieves a list of analyzers.'),
)

export type ListAnalyzersRequest = v.InferOutput<typeof ListAnalyzersRequestSchema>

export const ListArchiveRulesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Retrieves a list of archive rules created for the specified analyzer.'),
)

export type ListArchiveRulesRequest = v.InferOutput<typeof ListArchiveRulesRequestSchema>

export const SortCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      attributeName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the attribute to sort on.')),
      ]),
      orderBy: v.intersect([
        OrderBySchema,
        v.pipe(v.any(), v.description('The sort order, ascending or descending.')),
      ]),
    }),
  ),
  v.description('The criteria used to sort.'),
)

export type SortCriteria = v.InferOutput<typeof SortCriteriaSchema>

export const ListFindingsRequestSchema = v.pipe(
  v.object({
    analyzerArn: v.intersect([
      AnalyzerArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
        ),
      ),
    ]),
    filter: v.optional(
      v.intersect([
        FilterCriteriaMapSchema,
        v.pipe(v.any(), v.description('A filter to match for the findings to return.')),
      ]),
    ),
    sort: v.optional(
      v.intersect([
        SortCriteriaSchema,
        v.pipe(v.any(), v.description('The sort order for the findings returned.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A token used for pagination of results returned.')),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
      ]),
    ),
  }),
  v.description('Retrieves a list of findings generated by the specified analyzer.'),
)

export type ListFindingsRequest = v.InferOutput<typeof ListFindingsRequestSchema>

export const ListPolicyGenerationsRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
)

export type ListPolicyGenerationsRequestMaxResultsInteger = v.InferOutput<
  typeof ListPolicyGenerationsRequestMaxResultsIntegerSchema
>

export const ListPolicyGenerationsRequestSchema = v.partial(v.object({}))

export type ListPolicyGenerationsRequest = v.InferOutput<typeof ListPolicyGenerationsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Retrieves a list of tags applied to the specified resource.'),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const LocaleSchema = v.picklist([
  'DE',
  'EN',
  'ES',
  'FR',
  'IT',
  'JA',
  'KO',
  'PT_BR',
  'ZH_CN',
  'ZH_TW',
])

export type Locale = v.InferOutput<typeof LocaleSchema>

export const PolicyDocumentSchema = v.string()

export type PolicyDocument = v.InferOutput<typeof PolicyDocumentSchema>

export const PolicyGenerationDetailsSchema = v.pipe(
  v.object({
    principalArn: v.intersect([
      PrincipalArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM entity (user or role) for which you are generating a policy.',
        ),
      ),
    ]),
  }),
  v.description('Contains the ARN details about the IAM entity for which the policy is generated.'),
)

export type PolicyGenerationDetails = v.InferOutput<typeof PolicyGenerationDetailsSchema>

export const PolicyNameSchema = v.string()

export type PolicyName = v.InferOutput<typeof PolicyNameSchema>

export const PolicyTypeSchema = v.picklist([
  'IDENTITY_POLICY',
  'RESOURCE_POLICY',
  'SERVICE_CONTROL_POLICY',
])

export type PolicyType = v.InferOutput<typeof PolicyTypeSchema>

export const RdsDbClusterSnapshotAttributeNameSchema = v.string()

export type RdsDbClusterSnapshotAttributeName = v.InferOutput<
  typeof RdsDbClusterSnapshotAttributeNameSchema
>

export const RdsDbSnapshotAttributeNameSchema = v.string()

export type RdsDbSnapshotAttributeName = v.InferOutput<typeof RdsDbSnapshotAttributeNameSchema>

export const StartPolicyGenerationRequestSchema = v.object({
  policyGenerationDetails: v.intersect([
    PolicyGenerationDetailsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains the ARN of the IAM entity (user or role) for which you are generating a policy.',
      ),
    ),
  ]),
  cloudTrailDetails: v.optional(
    v.intersect([
      CloudTrailDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>CloudTrailDetails</code> object that contains details about a <code>Trail</code> that you want to analyze to generate policies.',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p>',
        ),
      ),
    ]),
  ),
})

export type StartPolicyGenerationRequest = v.InferOutput<typeof StartPolicyGenerationRequestSchema>

export const StartResourceScanRequestSchema = v.pipe(
  v.object({
    analyzerArn: v.intersect([
      AnalyzerArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
        ),
      ),
    ]),
    resourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the resource to scan.')),
    ]),
    resourceOwnerAccount: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Starts a scan of the policies applied to the specified resource.'),
)

export type StartResourceScanRequest = v.InferOutput<typeof StartResourceScanRequestSchema>

export const TagKeysSchema = v.array(StringSchema)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('The tags to add to the resource.')),
    ]),
  }),
  v.description('Adds a tag to the specified resource.'),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Removes a tag from the specified resource.'),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateArchiveRuleRequestSchema = v.pipe(
  v.object({
    filter: v.intersect([
      FilterCriteriaMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A filter to match for the rules to update. Only rules that match the filter are updated.',
        ),
      ),
    ]),
    clientToken: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('A client token.'))]),
    ),
  }),
  v.description('Updates the specified archive rule.'),
)

export type UpdateArchiveRuleRequest = v.InferOutput<typeof UpdateArchiveRuleRequestSchema>

export const UpdateFindingsRequestSchema = v.pipe(
  v.object({
    analyzerArn: v.intersect([
      AnalyzerArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
        ),
      ),
    ]),
    status: v.intersect([
      FindingStatusUpdateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
        ),
      ),
    ]),
    ids: v.optional(
      v.intersect([
        FindingIdListSchema,
        v.pipe(v.any(), v.description('The IDs of the findings to update.')),
      ]),
    ),
    resourceArn: v.optional(
      v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the resource identified in the finding.')),
      ]),
    ),
    clientToken: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('A client token.'))]),
    ),
  }),
  v.description('Updates findings with the new values provided in the request.'),
)

export type UpdateFindingsRequest = v.InferOutput<typeof UpdateFindingsRequestSchema>

export const ValidatePolicyResourceTypeSchema = v.picklist([
  'AWS::S3::Bucket',
  'AWS::S3::AccessPoint',
  'AWS::S3::MultiRegionAccessPoint',
  'AWS::S3ObjectLambda::AccessPoint',
  'AWS::IAM::AssumeRolePolicyDocument',
])

export type ValidatePolicyResourceType = v.InferOutput<typeof ValidatePolicyResourceTypeSchema>

export const ValidatePolicyRequestSchema = v.object({
  locale: v.optional(
    v.intersect([
      LocaleSchema,
      v.pipe(v.any(), v.description('The locale to use for localizing the findings.')),
    ]),
  ),
  policyDocument: v.intersect([
    PolicyDocumentSchema,
    v.pipe(
      v.any(),
      v.description('The JSON policy document to use as the content for the policy.'),
    ),
  ]),
  policyType: v.intersect([
    PolicyTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The type of policy to validate. Identity policies grant permissions to IAM principals. Identity policies include managed and inline policies for IAM roles, users, and groups. They also include service-control policies (SCPs) that are attached to an Amazon Web Services organization, organizational unit (OU), or an account.</p> <p>Resource policies grant permissions on Amazon Web Services resources. Resource policies include trust policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic input such as identity policy or resource policy or a specific input such as managed policy or Amazon S3 bucket policy. </p>',
      ),
    ),
  ]),
  validatePolicyResourceType: v.optional(
    v.intersect([
      ValidatePolicyResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of resource to attach to your resource policy. Specify a value for the policy validation resource type only if the policy type is <code>RESOURCE_POLICY</code>. For example, to validate a resource policy to attach to an Amazon S3 bucket, you can choose <code>AWS::S3::Bucket</code> for the policy validation resource type.</p> <p>For resource types not supported as valid values, IAM Access Analyzer runs policy checks that apply to all resource policies. For example, to validate a resource policy to attach to a KMS key, do not specify a value for the policy validation resource type and IAM Access Analyzer will run policy checks that apply to all resource policies.</p>',
        ),
      ),
    ]),
  ),
})

export type ValidatePolicyRequest = v.InferOutput<typeof ValidatePolicyRequestSchema>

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

export const putArchiveRuleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    analyzerArn: v.pipe(
      v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
      v.description('The Amazon resource name (ARN) of the analyzer.'),
    ),
    ruleName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The name of the rule to apply.'),
    ),
    clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
  }),
})

export const getPolicyGenerationJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  query: v.partial(
    v.object({
      includeResourcePlaceholders: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeServiceLevelTemplate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetGeneratedPolicyResponseSchema,
})

export const putPolicyGenerationJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: CancelPolicyGenerationResponseSchema,
})

export const getPolicyGenerationHandler = defineHandler({
  query: v.partial(
    v.object({
      principalArn: v.pipe(v.string(), v.regex(/arn:[^:]*:iam::[^:]*:(role|user)\/.{1,576}/)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListPolicyGenerationsResponseSchema,
})

export const putPolicyGenerationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    policyGenerationDetails: v.pipe(
      v.partial(
        v.object({
          principalArn: v.intersect([
            PrincipalArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ARN of the IAM entity (user or role) for which you are generating a policy.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Contains the ARN details about the IAM entity for which the policy is generated.',
      ),
    ),
    cloudTrailDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            trails: v.intersect([
              TrailListSchema,
              v.pipe(
                v.any(),
                v.description('A <code>Trail</code> object that contains settings for a trail.'),
              ),
            ]),
            accessRole: v.intersect([
              RoleArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and service last accessed information.',
                ),
              ),
            ]),
            startTime: v.intersect([
              TimestampSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
                ),
              ),
            ]),
            endTime: v.intersect([
              TimestampSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Contains information about CloudTrail access.'),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p>',
        ),
      ),
    ),
  }),
  response: StartPolicyGenerationResponseSchema,
})

export const postPolicyValidationHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    locale: v.optional(
      v.pipe(
        v.picklist(['DE', 'EN', 'ES', 'FR', 'IT', 'JA', 'KO', 'PT_BR', 'ZH_CN', 'ZH_TW']),
        v.description('The locale to use for localizing the findings.'),
      ),
    ),
    policyDocument: v.pipe(
      v.string(),
      v.description('The JSON policy document to use as the content for the policy.'),
    ),
    policyType: v.pipe(
      v.picklist(['IDENTITY_POLICY', 'RESOURCE_POLICY', 'SERVICE_CONTROL_POLICY']),
      v.description(
        '<p>The type of policy to validate. Identity policies grant permissions to IAM principals. Identity policies include managed and inline policies for IAM roles, users, and groups. They also include service-control policies (SCPs) that are attached to an Amazon Web Services organization, organizational unit (OU), or an account.</p> <p>Resource policies grant permissions on Amazon Web Services resources. Resource policies include trust policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic input such as identity policy or resource policy or a specific input such as managed policy or Amazon S3 bucket policy. </p>',
      ),
    ),
    validatePolicyResourceType: v.optional(
      v.pipe(
        v.picklist([
          'AWS::S3::Bucket',
          'AWS::S3::AccessPoint',
          'AWS::S3::MultiRegionAccessPoint',
          'AWS::S3ObjectLambda::AccessPoint',
          'AWS::IAM::AssumeRolePolicyDocument',
        ]),
        v.description(
          '<p>The type of resource to attach to your resource policy. Specify a value for the policy validation resource type only if the policy type is <code>RESOURCE_POLICY</code>. For example, to validate a resource policy to attach to an Amazon S3 bucket, you can choose <code>AWS::S3::Bucket</code> for the policy validation resource type.</p> <p>For resource types not supported as valid values, IAM Access Analyzer runs policy checks that apply to all resource policies. For example, to validate a resource policy to attach to a KMS key, do not specify a value for the policy validation resource type and IAM Access Analyzer will run policy checks that apply to all resource policies.</p>',
        ),
      ),
    ),
  }),
  response: ValidatePolicyResponseSchema,
})

export const putAccessPreviewHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    analyzerArn: v.pipe(
      v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
      v.description(
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
      ),
    ),
    configurations: v.pipe(
      v.record(v.string(), ConfigurationSchema),
      v.description(
        'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
      ),
    ),
    clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
  }),
  response: CreateAccessPreviewResponseSchema,
})

export const getAccessPreviewAccessPreviewIdAnalyzerArnHandler = defineHandler({
  param: v.object({
    accessPreviewId: v.pipe(
      v.string(),
      v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
    ),
  }),
  query: v.object({
    analyzerArn: v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetAccessPreviewResponseSchema,
})

export const postAccessPreviewAccessPreviewIdHandler = defineHandler({
  param: v.object({
    accessPreviewId: v.pipe(
      v.string(),
      v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
    ),
  }),
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    analyzerArn: v.pipe(
      v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
      v.description(
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.record(v.string(), CriterionSchema),
        v.description('Criteria to filter the returned findings.'),
      ),
    ),
    nextToken: v.optional(
      v.pipe(v.string(), v.description('A token used for pagination of results returned.')),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of results to return in the response.'),
      ),
    ),
  }),
  response: ListAccessPreviewFindingsResponseSchema,
})

export const getAnalyzerHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist(['ACCOUNT', 'ORGANIZATION']),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListAnalyzersResponseSchema,
})

export const putAnalyzerHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    analyzerName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The name of the analyzer to create.'),
    ),
    type: v.pipe(
      v.picklist(['ACCOUNT', 'ORGANIZATION']),
      v.description(
        'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
      ),
    ),
    archiveRules: v.optional(
      v.pipe(
        v.array(InlineArchiveRuleSchema),
        v.description(
          'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description('The tags to apply to the analyzer.'),
      ),
    ),
    clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
  }),
  response: CreateAnalyzerResponseSchema,
})

export const getAnalyzerAnalyzerNameArchiveRuleHandler = defineHandler({
  param: v.object({
    analyzerName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListArchiveRulesResponseSchema,
})

export const putAnalyzerAnalyzerNameArchiveRuleHandler = defineHandler({
  param: v.object({
    analyzerName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ruleName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The name of the rule to create.'),
    ),
    filter: v.pipe(
      v.record(v.string(), CriterionSchema),
      v.description('The criteria for the rule.'),
    ),
    clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
  }),
})

export const getAnalyzerAnalyzerNameHandler = defineHandler({
  param: v.object({
    analyzerName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetAnalyzerResponseSchema,
})

export const deleteAnalyzerAnalyzerNameHandler = defineHandler({
  param: v.object({
    analyzerName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  query: v.partial(v.object({ clientToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getAnalyzerAnalyzerNameArchiveRuleRuleNameHandler = defineHandler({
  param: v.object({
    analyzerName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    ruleName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetArchiveRuleResponseSchema,
})

export const putAnalyzerAnalyzerNameArchiveRuleRuleNameHandler = defineHandler({
  param: v.object({
    analyzerName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    ruleName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    filter: v.pipe(
      v.record(v.string(), CriterionSchema),
      v.description(
        'A filter to match for the rules to update. Only rules that match the filter are updated.',
      ),
    ),
    clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
  }),
})

export const deleteAnalyzerAnalyzerNameArchiveRuleRuleNameHandler = defineHandler({
  param: v.object({
    analyzerName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    ruleName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  query: v.partial(v.object({ clientToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getAnalyzedResourceAnalyzerArnResourceArnHandler = defineHandler({
  query: v.object({
    analyzerArn: v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
    resourceArn: v.pipe(v.string(), v.regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetAnalyzedResourceResponseSchema,
})

export const getFindingIdAnalyzerArnHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    analyzerArn: v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetFindingResponseSchema,
})

export const putFindingHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    analyzerArn: v.pipe(
      v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
      v.description(
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
      ),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'ARCHIVED']),
      v.description(
        'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
      ),
    ),
    ids: v.optional(
      v.pipe(v.array(FindingIdSchema), v.description('The IDs of the findings to update.')),
    ),
    resourceArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)),
        v.description('The ARN of the resource identified in the finding.'),
      ),
    ),
    clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
  }),
})

export const postFindingHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    analyzerArn: v.pipe(
      v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
      v.description(
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.record(v.string(), CriterionSchema),
        v.description('A filter to match for the findings to return.'),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.partial(
          v.object({
            attributeName: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The name of the attribute to sort on.')),
            ]),
            orderBy: v.intersect([
              OrderBySchema,
              v.pipe(v.any(), v.description('The sort order, ascending or descending.')),
            ]),
          }),
        ),
        v.description('The criteria used to sort.'),
      ),
    ),
    nextToken: v.optional(
      v.pipe(v.string(), v.description('A token used for pagination of results returned.')),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of results to return in the response.'),
      ),
    ),
  }),
  response: ListFindingsResponseSchema,
})

export const getAccessPreviewAnalyzerArnHandler = defineHandler({
  query: v.object({
    analyzerArn: v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
    nextToken: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListAccessPreviewsResponseSchema,
})

export const postAnalyzedResourceHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    analyzerArn: v.pipe(
      v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
      v.description(
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
      ),
    ),
    resourceType: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of resource.'),
      ),
    ),
    nextToken: v.optional(
      v.pipe(v.string(), v.description('A token used for pagination of results returned.')),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of results to return in the response.'),
      ),
    ),
  }),
  response: ListAnalyzedResourcesResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), StringSchema),
      v.description('The tags to add to the resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})

export const postResourceScanHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    analyzerArn: v.pipe(
      v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
      v.description(
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
      ),
    ),
    resourceArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)),
      v.description('The ARN of the resource to scan.'),
    ),
    resourceOwnerAccount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
        ),
      ),
    ),
  }),
})
