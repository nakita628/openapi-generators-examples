import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const CancelPolicyGenerationResponseSchema = z.object({})

export type CancelPolicyGenerationResponse = z.infer<typeof CancelPolicyGenerationResponseSchema>

export const AccessPreviewIdSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)

export type AccessPreviewId = z.infer<typeof AccessPreviewIdSchema>

export const CreateAccessPreviewResponseSchema = z.object({
  id: z.intersection(
    AccessPreviewIdSchema,
    z.any().meta({ description: 'The unique ID for the access preview.' }),
  ),
})

export type CreateAccessPreviewResponse = z.infer<typeof CreateAccessPreviewResponseSchema>

export const EbsUserIdSchema = z.string()

export type EbsUserId = z.infer<typeof EbsUserIdSchema>

export const EbsUserIdListSchema = z.array(EbsUserIdSchema)

export type EbsUserIdList = z.infer<typeof EbsUserIdListSchema>

export const EbsGroupSchema = z.string()

export type EbsGroup = z.infer<typeof EbsGroupSchema>

export const EbsGroupListSchema = z.array(EbsGroupSchema)

export type EbsGroupList = z.infer<typeof EbsGroupListSchema>

export const EbsSnapshotDataEncryptionKeyIdSchema = z.string()

export type EbsSnapshotDataEncryptionKeyId = z.infer<typeof EbsSnapshotDataEncryptionKeyIdSchema>

export const EbsSnapshotConfigurationSchema = z
  .object({
    userIds: z
      .intersection(
        EbsUserIdListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IDs of the Amazon Web Services accounts that have access to the Amazon EBS volume snapshot.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>userIds</code>, then the access preview uses the existing shared <code>userIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>userIds</code>, then the access preview considers the snapshot without any <code>userIds</code>.</p> </li> <li> <p>To propose deletion of existing shared <code>accountIds</code>, you can specify an empty list for <code>userIds</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    groups: z
      .intersection(
        EbsGroupListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The groups that have access to the Amazon EBS volume snapshot. If the value <code>all</code> is specified, then the Amazon EBS volume snapshot is public.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>groups</code>, then the access preview uses the existing shared <code>groups</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>groups</code>, then the access preview considers the snapshot without any <code>groups</code>.</p> </li> <li> <p>To propose deletion of existing shared <code>groups</code>, you can specify an empty list for <code>groups</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        EbsSnapshotDataEncryptionKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The KMS key identifier for an encrypted Amazon EBS volume snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>kmsKeyId</code>, the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The proposed access control configuration for an Amazon EBS volume snapshot. You can propose a configuration for a new Amazon EBS volume snapshot or an Amazon EBS volume snapshot that you own by specifying the user IDs, groups, and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifySnapshotAttribute.html">ModifySnapshotAttribute</a>.',
  })

export type EbsSnapshotConfiguration = z.infer<typeof EbsSnapshotConfigurationSchema>

export const EcrRepositoryPolicySchema = z.string()

export type EcrRepositoryPolicy = z.infer<typeof EcrRepositoryPolicySchema>

export const EcrRepositoryConfigurationSchema = z
  .object({
    repositoryPolicy: z
      .intersection(
        EcrRepositoryPolicySchema,
        z
          .any()
          .meta({
            description:
              'The JSON repository policy text to apply to the Amazon ECR repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Private repository policy examples</a> in the <i>Amazon ECR User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The proposed access control configuration for an Amazon ECR repository. You can propose a configuration for a new Amazon ECR repository or an existing Amazon ECR repository that you own by specifying the Amazon ECR policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_Repository.html">Repository</a>.</p> <ul> <li> <p>If the configuration is for an existing Amazon ECR repository and you do not specify the Amazon ECR policy, then the access preview uses the existing Amazon ECR policy for the repository.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon ECR repository without a policy.</p> </li> <li> <p>To propose deletion of an existing Amazon ECR repository policy, you can specify an empty string for the Amazon ECR policy.</p> </li> </ul>',
  })

export type EcrRepositoryConfiguration = z.infer<typeof EcrRepositoryConfigurationSchema>

export const IamTrustPolicySchema = z.string()

export type IamTrustPolicy = z.infer<typeof IamTrustPolicySchema>

export const IamRoleConfigurationSchema = z
  .object({
    trustPolicy: z
      .intersection(
        IamTrustPolicySchema,
        z.any().meta({ description: 'The proposed trust policy for the IAM role.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The proposed access control configuration for an IAM role. You can propose a configuration for a new IAM role or an existing IAM role that you own by specifying the trust policy. If the configuration is for a new IAM role, you must specify the trust policy. If the configuration is for an existing IAM role that you own and you do not propose the trust policy, the access preview uses the existing trust policy for the role. The proposed trust policy cannot be an empty string. For more information about role trust policy limits, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a>.',
  })

export type IamRoleConfiguration = z.infer<typeof IamRoleConfigurationSchema>

export const EfsFileSystemPolicySchema = z.string()

export type EfsFileSystemPolicy = z.infer<typeof EfsFileSystemPolicySchema>

export const EfsFileSystemConfigurationSchema = z
  .object({
    fileSystemPolicy: z
      .intersection(
        EfsFileSystemPolicySchema,
        z
          .any()
          .meta({
            description:
              'The JSON policy definition to apply to the Amazon EFS file system. For more information on the elements that make up a file system policy, see <a href="https://docs.aws.amazon.com/efs/latest/ug/access-control-overview.html#access-control-manage-access-intro-resource-policies">Amazon EFS Resource-based policies</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The proposed access control configuration for an Amazon EFS file system. You can propose a configuration for a new Amazon EFS file system or an existing Amazon EFS file system that you own by specifying the Amazon EFS policy. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/using-fs.html">Using file systems in Amazon EFS</a>.</p> <ul> <li> <p>If the configuration is for an existing Amazon EFS file system and you do not specify the Amazon EFS policy, then the access preview uses the existing Amazon EFS policy for the file system.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon EFS file system without a policy.</p> </li> <li> <p>To propose deletion of an existing Amazon EFS file system policy, you can specify an empty string for the Amazon EFS policy.</p> </li> </ul>',
  })

export type EfsFileSystemConfiguration = z.infer<typeof EfsFileSystemConfigurationSchema>

export const KmsKeyPolicySchema = z.string()

export type KmsKeyPolicy = z.infer<typeof KmsKeyPolicySchema>

export const KmsKeyPoliciesMapSchema = z.record(z.string(), KmsKeyPolicySchema)

export type KmsKeyPoliciesMap = z.infer<typeof KmsKeyPoliciesMapSchema>

export const KmsGrantOperationSchema = z.enum([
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

export type KmsGrantOperation = z.infer<typeof KmsGrantOperationSchema>

export const KmsGrantOperationsListSchema = z.array(KmsGrantOperationSchema)

export type KmsGrantOperationsList = z.infer<typeof KmsGrantOperationsListSchema>

export const GranteePrincipalSchema = z.string()

export type GranteePrincipal = z.infer<typeof GranteePrincipalSchema>

export const RetiringPrincipalSchema = z.string()

export type RetiringPrincipal = z.infer<typeof RetiringPrincipalSchema>

export const KmsConstraintsValueSchema = z.string()

export type KmsConstraintsValue = z.infer<typeof KmsConstraintsValueSchema>

export const KmsConstraintsMapSchema = z.record(z.string(), KmsConstraintsValueSchema)

export type KmsConstraintsMap = z.infer<typeof KmsConstraintsMapSchema>

export const KmsGrantConstraintsSchema = z
  .object({
    encryptionContextEquals: z
      .intersection(
        KmsConstraintsMapSchema,
        z
          .any()
          .meta({
            description:
              'A list of key-value pairs that must match the encryption context in the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operation</a> request. The grant allows the operation only when the encryption context in the request is the same as the encryption context specified in this constraint.',
          }),
      )
      .exactOptional(),
    encryptionContextSubset: z
      .intersection(
        KmsConstraintsMapSchema,
        z
          .any()
          .meta({
            description:
              'A list of key-value pairs that must be included in the encryption context of the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operation</a> request. The grant allows the cryptographic operation only when the encryption context in the request includes the key-value pairs specified in this constraint, although it can include additional key-value pairs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use this structure to propose allowing <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a> in the grant only when the operation request includes the specified <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">encryption context</a>. You can specify only one type of encryption context. An empty map is treated as not specified. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_GrantConstraints.html">GrantConstraints</a>.',
  })

export type KmsGrantConstraints = z.infer<typeof KmsGrantConstraintsSchema>

export const IssuingAccountSchema = z.string()

export type IssuingAccount = z.infer<typeof IssuingAccountSchema>

export const KmsGrantConfigurationSchema = z
  .object({
    operations: z.intersection(
      KmsGrantOperationsListSchema,
      z.any().meta({ description: 'A list of operations that the grant permits.' }),
    ),
    granteePrincipal: z.intersection(
      GranteePrincipalSchema,
      z
        .any()
        .meta({
          description:
            'The principal that is given permission to perform the operations that the grant permits.',
        }),
    ),
    retiringPrincipal: z
      .intersection(
        RetiringPrincipalSchema,
        z
          .any()
          .meta({
            description:
              'The principal that is given permission to retire the grant by using <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_RetireGrant.html">RetireGrant</a> operation.',
          }),
      )
      .exactOptional(),
    constraints: z
      .intersection(
        KmsGrantConstraintsSchema,
        z
          .any()
          .meta({
            description:
              'Use this structure to propose allowing <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a> in the grant only when the operation request includes the specified <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">encryption context</a>.',
          }),
      )
      .exactOptional(),
    issuingAccount: z.intersection(
      IssuingAccountSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Web Services account under which the grant was issued. The account is used to propose KMS grants issued by accounts other than the owner of the key.',
        }),
    ),
  })
  .meta({
    description:
      'A proposed grant configuration for a KMS key. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateGrant.html">CreateGrant</a>.',
  })

export type KmsGrantConfiguration = z.infer<typeof KmsGrantConfigurationSchema>

export const KmsGrantConfigurationsListSchema = z.array(KmsGrantConfigurationSchema)

export type KmsGrantConfigurationsList = z.infer<typeof KmsGrantConfigurationsListSchema>

export const KmsKeyConfigurationSchema = z
  .object({
    keyPolicies: z
      .intersection(
        KmsKeyPoliciesMapSchema,
        z
          .any()
          .meta({
            description:
              'Resource policy configuration for the KMS key. The only valid value for the name of the key policy is <code>default</code>. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html#key-policy-default">Default key policy</a>.',
          }),
      )
      .exactOptional(),
    grants: z
      .intersection(
        KmsGrantConfigurationsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of proposed grant configurations for the KMS key. If the proposed grant configuration is for an existing key, the access preview uses the proposed list of grant configurations in place of the existing grants. Otherwise, the access preview uses the existing grants for the key.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Proposed access control configuration for a KMS key. You can propose a configuration for a new KMS key or an existing KMS key that you own by specifying the key policy and KMS grant configuration. If the configuration is for an existing key and you do not specify the key policy, the access preview uses the existing policy for the key. If the access preview is for a new resource and you do not specify the key policy, then the access preview uses the default key policy. The proposed key policy cannot be an empty string. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html#key-policy-default">Default key policy</a>. For more information about key policy limits, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/resource-limits.html">Resource quotas</a>.</p> <p/>',
  })

export type KmsKeyConfiguration = z.infer<typeof KmsKeyConfigurationSchema>

export const RdsDbClusterSnapshotAccountIdSchema = z.string()

export type RdsDbClusterSnapshotAccountId = z.infer<typeof RdsDbClusterSnapshotAccountIdSchema>

export const RdsDbClusterSnapshotAccountIdsListSchema = z.array(RdsDbClusterSnapshotAccountIdSchema)

export type RdsDbClusterSnapshotAccountIdsList = z.infer<
  typeof RdsDbClusterSnapshotAccountIdsListSchema
>

export const RdsDbClusterSnapshotAttributeValueSchema = z
  .object({
    accountIds: z
      .intersection(
        RdsDbClusterSnapshotAccountIdsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services account IDs that have access to the manual Amazon RDS DB cluster snapshot. If the value <code>all</code> is specified, then the Amazon RDS DB cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB cluster snapshot and you do not specify the <code>accountIds</code> in <code>RdsDbClusterSnapshotAttributeValue</code>, then the access preview uses the existing shared <code>accountIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>accountIds</code> in <code>RdsDbClusterSnapshotAttributeValue</code>, then the access preview considers the snapshot without any attributes.</p> </li> <li> <p>To propose deletion of existing shared <code>accountIds</code>, you can specify an empty list for <code>accountIds</code> in the <code>RdsDbClusterSnapshotAttributeValue</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The values for a manual Amazon RDS DB cluster snapshot attribute.' })

export type RdsDbClusterSnapshotAttributeValue = z.infer<
  typeof RdsDbClusterSnapshotAttributeValueSchema
>

export const RdsDbClusterSnapshotAttributesMapSchema = z.record(
  z.string(),
  RdsDbClusterSnapshotAttributeValueSchema,
)

export type RdsDbClusterSnapshotAttributesMap = z.infer<
  typeof RdsDbClusterSnapshotAttributesMapSchema
>

export const RdsDbClusterSnapshotKmsKeyIdSchema = z.string()

export type RdsDbClusterSnapshotKmsKeyId = z.infer<typeof RdsDbClusterSnapshotKmsKeyIdSchema>

export const RdsDbClusterSnapshotConfigurationSchema = z
  .object({
    attributes: z
      .intersection(
        RdsDbClusterSnapshotAttributesMapSchema,
        z
          .any()
          .meta({
            description:
              'The names and values of manual DB cluster snapshot attributes. Manual DB cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB cluster snapshot. The only valid value for <code>AttributeName</code> for the attribute map is <code>restore</code> ',
          }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        RdsDbClusterSnapshotKmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The KMS key identifier for an encrypted Amazon RDS DB cluster snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB cluster snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>kmsKeyId</code>, then the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The proposed access control configuration for an Amazon RDS DB cluster snapshot. You can propose a configuration for a new Amazon RDS DB cluster snapshot or an Amazon RDS DB cluster snapshot that you own by specifying the <code>RdsDbClusterSnapshotAttributeValue</code> and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ModifyDBClusterSnapshotAttribute.html">ModifyDBClusterSnapshotAttribute</a>.',
  })

export type RdsDbClusterSnapshotConfiguration = z.infer<
  typeof RdsDbClusterSnapshotConfigurationSchema
>

export const RdsDbSnapshotAccountIdSchema = z.string()

export type RdsDbSnapshotAccountId = z.infer<typeof RdsDbSnapshotAccountIdSchema>

export const RdsDbSnapshotAccountIdsListSchema = z.array(RdsDbSnapshotAccountIdSchema)

export type RdsDbSnapshotAccountIdsList = z.infer<typeof RdsDbSnapshotAccountIdsListSchema>

export const RdsDbSnapshotAttributeValueSchema = z
  .object({
    accountIds: z
      .intersection(
        RdsDbSnapshotAccountIdsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services account IDs that have access to the manual Amazon RDS DB snapshot. If the value <code>all</code> is specified, then the Amazon RDS DB snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB snapshot and you do not specify the <code>accountIds</code> in <code>RdsDbSnapshotAttributeValue</code>, then the access preview uses the existing shared <code>accountIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>accountIds</code> in <code>RdsDbSnapshotAttributeValue</code>, then the access preview considers the snapshot without any attributes.</p> </li> <li> <p>To propose deletion of an existing shared <code>accountIds</code>, you can specify an empty list for <code>accountIds</code> in the <code>RdsDbSnapshotAttributeValue</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The name and values of a manual Amazon RDS DB snapshot attribute. Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot.',
  })

export type RdsDbSnapshotAttributeValue = z.infer<typeof RdsDbSnapshotAttributeValueSchema>

export const RdsDbSnapshotAttributesMapSchema = z.record(
  z.string(),
  RdsDbSnapshotAttributeValueSchema,
)

export type RdsDbSnapshotAttributesMap = z.infer<typeof RdsDbSnapshotAttributesMapSchema>

export const RdsDbSnapshotKmsKeyIdSchema = z.string()

export type RdsDbSnapshotKmsKeyId = z.infer<typeof RdsDbSnapshotKmsKeyIdSchema>

export const RdsDbSnapshotConfigurationSchema = z
  .object({
    attributes: z
      .intersection(
        RdsDbSnapshotAttributesMapSchema,
        z
          .any()
          .meta({
            description:
              'The names and values of manual DB snapshot attributes. Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot. The only valid value for <code>attributeName</code> for the attribute map is restore.',
          }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        RdsDbSnapshotKmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The KMS key identifier for an encrypted Amazon RDS DB snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>kmsKeyId</code>, then the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The proposed access control configuration for an Amazon RDS DB snapshot. You can propose a configuration for a new Amazon RDS DB snapshot or an Amazon RDS DB snapshot that you own by specifying the <code>RdsDbSnapshotAttributeValue</code> and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ModifyDBSnapshotAttribute.html">ModifyDBSnapshotAttribute</a>.',
  })

export type RdsDbSnapshotConfiguration = z.infer<typeof RdsDbSnapshotConfigurationSchema>

export const SecretsManagerSecretKmsIdSchema = z.string()

export type SecretsManagerSecretKmsId = z.infer<typeof SecretsManagerSecretKmsIdSchema>

export const SecretsManagerSecretPolicySchema = z.string()

export type SecretsManagerSecretPolicy = z.infer<typeof SecretsManagerSecretPolicySchema>

export const SecretsManagerSecretConfigurationSchema = z
  .object({
    kmsKeyId: z
      .intersection(
        SecretsManagerSecretKmsIdSchema,
        z.any().meta({ description: 'The proposed ARN, key ID, or alias of the KMS key.' }),
      )
      .exactOptional(),
    secretPolicy: z
      .intersection(
        SecretsManagerSecretPolicySchema,
        z
          .any()
          .meta({
            description:
              'The proposed resource policy defining who can access or manage the secret.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration for a Secrets Manager secret. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_CreateSecret.html">CreateSecret</a>.</p> <p>You can propose a configuration for a new secret or an existing secret that you own by specifying the secret policy and optional KMS encryption key. If the configuration is for an existing secret and you do not specify the secret policy, the access preview uses the existing policy for the secret. If the access preview is for a new resource and you do not specify the policy, the access preview assumes a secret without a policy. To propose deletion of an existing policy, you can specify an empty string. If the proposed configuration is for a new secret and you do not specify the KMS key ID, the access preview uses the Amazon Web Services managed key <code>aws/secretsmanager</code>. If you specify an empty string for the KMS key ID, the access preview uses the Amazon Web Services managed key of the Amazon Web Services account. For more information about secret policy limits, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_limits.html">Quotas for Secrets Manager.</a>.</p>',
  })

export type SecretsManagerSecretConfiguration = z.infer<
  typeof SecretsManagerSecretConfigurationSchema
>

export const S3BucketPolicySchema = z.string()

export type S3BucketPolicy = z.infer<typeof S3BucketPolicySchema>

export const AclPermissionSchema = z.enum([
  'READ',
  'WRITE',
  'READ_ACP',
  'WRITE_ACP',
  'FULL_CONTROL',
])

export type AclPermission = z.infer<typeof AclPermissionSchema>

export const AclCanonicalIdSchema = z.string()

export type AclCanonicalId = z.infer<typeof AclCanonicalIdSchema>

export const AclUriSchema = z.string()

export type AclUri = z.infer<typeof AclUriSchema>

export const AclGranteeSchema = z
  .object({
    id: z
      .intersection(
        AclCanonicalIdSchema,
        z
          .any()
          .meta({
            description:
              'The value specified is the canonical user ID of an Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    uri: z
      .intersection(
        AclUriSchema,
        z.any().meta({ description: 'Used for granting permissions to a predefined group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'You specify each grantee as a type-value pair using one of these types. You can specify only one type of grantee. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketAcl.html">PutBucketAcl</a>.',
  })

export type AclGrantee = z.infer<typeof AclGranteeSchema>

export const S3BucketAclGrantConfigurationSchema = z
  .object({
    permission: z.intersection(
      AclPermissionSchema,
      z.any().meta({ description: 'The permissions being granted.' }),
    ),
    grantee: z.intersection(
      AclGranteeSchema,
      z.any().meta({ description: 'The grantee to whom you’re assigning access rights.' }),
    ),
  })
  .meta({
    description:
      'A proposed access control list grant configuration for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#setting-acls">How to Specify an ACL</a>.',
  })

export type S3BucketAclGrantConfiguration = z.infer<typeof S3BucketAclGrantConfigurationSchema>

export const S3BucketAclGrantConfigurationsListSchema = z.array(S3BucketAclGrantConfigurationSchema)

export type S3BucketAclGrantConfigurationsList = z.infer<
  typeof S3BucketAclGrantConfigurationsListSchema
>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const S3PublicAccessBlockConfigurationSchema = z
  .object({
    ignorePublicAcls: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this bucket. ',
        }),
    ),
    restrictPublicBuckets: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies whether Amazon S3 should restrict public bucket policies for this bucket. ',
        }),
    ),
  })
  .meta({
    description:
      'The <code>PublicAccessBlock</code> configuration to apply to this Amazon S3 bucket. If the proposed configuration is for an existing Amazon S3 bucket and the configuration is not specified, the access preview uses the existing setting. If the proposed configuration is for a new bucket and the configuration is not specified, the access preview uses <code>false</code>. If the proposed configuration is for a new access point or multi-region access point and the access point BPA configuration is not specified, the access preview uses <code>true</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-publicaccessblockconfiguration.html">PublicAccessBlockConfiguration</a>. ',
  })

export type S3PublicAccessBlockConfiguration = z.infer<
  typeof S3PublicAccessBlockConfigurationSchema
>

export const AccessPointPolicySchema = z.string()

export type AccessPointPolicy = z.infer<typeof AccessPointPolicySchema>

export const VpcIdSchema = z.string().regex(/vpc-([0-9a-f]){8}(([0-9a-f]){9})?/)

export type VpcId = z.infer<typeof VpcIdSchema>

export const VpcConfigurationSchema = z
  .object({
    vpcId: z.intersection(
      VpcIdSchema,
      z
        .any()
        .meta({
          description:
            ' If this field is specified, this access point will only allow connections from the specified VPC ID. ',
        }),
    ),
  })
  .meta({
    description:
      'The proposed virtual private cloud (VPC) configuration for the Amazon S3 access point. VPC configuration does not apply to multi-region access points. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_VpcConfiguration.html">VpcConfiguration</a>. ',
  })

export type VpcConfiguration = z.infer<typeof VpcConfigurationSchema>

export const InternetConfigurationSchema = z
  .object({})
  .meta({
    description:
      'This configuration sets the network origin for the Amazon S3 access point or multi-region access point to <code>Internet</code>.',
  })

export type InternetConfiguration = z.infer<typeof InternetConfigurationSchema>

export const NetworkOriginConfigurationSchema = z
  .object({
    vpcConfiguration: VpcConfigurationSchema.exactOptional(),
    internetConfiguration: z
      .intersection(
        InternetConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for the Amazon S3 access point or multi-region access point with an <code>Internet</code> origin.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The proposed <code>InternetConfiguration</code> or <code>VpcConfiguration</code> to apply to the Amazon S3 access point. <code>VpcConfiguration</code> does not apply to multi-region access points. You can make the access point accessible from the internet, or you can specify that all requests made through that access point must originate from a specific virtual private cloud (VPC). You can specify only one type of network configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/creating-access-points.html">Creating access points</a>.',
  })

export type NetworkOriginConfiguration = z.infer<typeof NetworkOriginConfigurationSchema>

export const S3AccessPointConfigurationSchema = z
  .object({
    accessPointPolicy: z
      .intersection(
        AccessPointPolicySchema,
        z.any().meta({ description: 'The access point or multi-region access point policy.' }),
      )
      .exactOptional(),
    publicAccessBlock: z
      .intersection(
        S3PublicAccessBlockConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The proposed <code>S3PublicAccessBlock</code> configuration to apply to this Amazon S3 access point or multi-region access point.',
          }),
      )
      .exactOptional(),
    networkOrigin: z
      .intersection(
        NetworkOriginConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The proposed <code>Internet</code> and <code>VpcConfiguration</code> to apply to this Amazon S3 access point. <code>VpcConfiguration</code> does not apply to multi-region access points. If the access preview is for a new resource and neither is specified, the access preview uses <code>Internet</code> for the network origin. If the access preview is for an existing resource and neither is specified, the access preview uses the exiting network origin.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for an Amazon S3 access point or multi-region access point for the bucket. You can propose up to 10 access points or multi-region access points per bucket. If the proposed Amazon S3 access point configuration is for an existing bucket, the access preview uses the proposed access point configuration in place of the existing access points. To propose an access point without a policy, you can provide an empty string as the access point policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/creating-access-points.html">Creating access points</a>. For more information about access point policy limits, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-points-restrictions-limitations.html">Access points restrictions and limitations</a>.',
  })

export type S3AccessPointConfiguration = z.infer<typeof S3AccessPointConfigurationSchema>

export const S3AccessPointConfigurationsMapSchema = z.record(
  z.string(),
  S3AccessPointConfigurationSchema,
)

export type S3AccessPointConfigurationsMap = z.infer<typeof S3AccessPointConfigurationsMapSchema>

export const S3BucketConfigurationSchema = z
  .object({
    bucketPolicy: z
      .intersection(
        S3BucketPolicySchema,
        z.any().meta({ description: 'The proposed bucket policy for the Amazon S3 bucket.' }),
      )
      .exactOptional(),
    bucketAclGrants: z
      .intersection(
        S3BucketAclGrantConfigurationsListSchema,
        z
          .any()
          .meta({
            description:
              'The proposed list of ACL grants for the Amazon S3 bucket. You can propose up to 100 ACL grants per bucket. If the proposed grant configuration is for an existing bucket, the access preview uses the proposed list of grant configurations in place of the existing grants. Otherwise, the access preview uses the existing grants for the bucket.',
          }),
      )
      .exactOptional(),
    bucketPublicAccessBlock: z
      .intersection(
        S3PublicAccessBlockConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The proposed block public access configuration for the Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    accessPoints: z
      .intersection(
        S3AccessPointConfigurationsMapSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of Amazon S3 access points or multi-region access points for the bucket. You can propose up to 10 new access points per bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Proposed access control configuration for an Amazon S3 bucket. You can propose a configuration for a new Amazon S3 bucket or an existing Amazon S3 bucket that you own by specifying the Amazon S3 bucket policy, bucket ACLs, bucket BPA settings, Amazon S3 access points, and multi-region access points attached to the bucket. If the configuration is for an existing Amazon S3 bucket and you do not specify the Amazon S3 bucket policy, the access preview uses the existing policy attached to the bucket. If the access preview is for a new resource and you do not specify the Amazon S3 bucket policy, the access preview assumes a bucket without a policy. To propose deletion of an existing bucket policy, you can specify an empty string. For more information about bucket policy limits, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/example-bucket-policies.html">Bucket Policy Examples</a>.',
  })

export type S3BucketConfiguration = z.infer<typeof S3BucketConfigurationSchema>

export const SnsTopicPolicySchema = z.string().min(0).max(30720)

export type SnsTopicPolicy = z.infer<typeof SnsTopicPolicySchema>

export const SnsTopicConfigurationSchema = z
  .object({
    topicPolicy: z
      .intersection(
        SnsTopicPolicySchema,
        z
          .any()
          .meta({
            description:
              'The JSON policy text that defines who can access an Amazon SNS topic. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-access-policy-use-cases.html">Example cases for Amazon SNS access control</a> in the <i>Amazon SNS Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The proposed access control configuration for an Amazon SNS topic. You can propose a configuration for a new Amazon SNS topic or an existing Amazon SNS topic that you own by specifying the policy. If the configuration is for an existing Amazon SNS topic and you do not specify the Amazon SNS policy, then the access preview uses the existing Amazon SNS policy for the topic. If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon SNS topic without a policy. To propose deletion of an existing Amazon SNS topic policy, you can specify an empty string for the Amazon SNS policy. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Topic.html">Topic</a>.',
  })

export type SnsTopicConfiguration = z.infer<typeof SnsTopicConfigurationSchema>

export const SqsQueuePolicySchema = z.string()

export type SqsQueuePolicy = z.infer<typeof SqsQueuePolicySchema>

export const SqsQueueConfigurationSchema = z
  .object({
    queuePolicy: z
      .intersection(
        SqsQueuePolicySchema,
        z.any().meta({ description: ' The proposed resource policy for the Amazon SQS queue. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The proposed access control configuration for an Amazon SQS queue. You can propose a configuration for a new Amazon SQS queue or an existing Amazon SQS queue that you own by specifying the Amazon SQS policy. If the configuration is for an existing Amazon SQS queue and you do not specify the Amazon SQS policy, the access preview uses the existing Amazon SQS policy for the queue. If the access preview is for a new resource and you do not specify the policy, the access preview assumes an Amazon SQS queue without a policy. To propose deletion of an existing Amazon SQS queue policy, you can specify an empty string for the Amazon SQS policy. For more information about Amazon SQS policy limits, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-policies.html">Quotas related to policies</a>.',
  })

export type SqsQueueConfiguration = z.infer<typeof SqsQueueConfigurationSchema>

export const ConfigurationSchema = z
  .object({
    ebsSnapshot: z
      .intersection(
        EbsSnapshotConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The access control configuration is for an Amazon EBS volume snapshot.',
          }),
      )
      .exactOptional(),
    ecrRepository: z
      .intersection(
        EcrRepositoryConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The access control configuration is for an Amazon ECR repository.',
          }),
      )
      .exactOptional(),
    iamRole: z
      .intersection(
        IamRoleConfigurationSchema,
        z.any().meta({ description: 'The access control configuration is for an IAM role. ' }),
      )
      .exactOptional(),
    efsFileSystem: z
      .intersection(
        EfsFileSystemConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The access control configuration is for an Amazon EFS file system.',
          }),
      )
      .exactOptional(),
    kmsKey: z
      .intersection(
        KmsKeyConfigurationSchema,
        z.any().meta({ description: 'The access control configuration is for a KMS key. ' }),
      )
      .exactOptional(),
    rdsDbClusterSnapshot: z
      .intersection(
        RdsDbClusterSnapshotConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The access control configuration is for an Amazon RDS DB cluster snapshot.',
          }),
      )
      .exactOptional(),
    rdsDbSnapshot: z
      .intersection(
        RdsDbSnapshotConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The access control configuration is for an Amazon RDS DB snapshot.',
          }),
      )
      .exactOptional(),
    secretsManagerSecret: z
      .intersection(
        SecretsManagerSecretConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The access control configuration is for a Secrets Manager secret.',
          }),
      )
      .exactOptional(),
    s3Bucket: z
      .intersection(
        S3BucketConfigurationSchema,
        z
          .any()
          .meta({ description: 'The access control configuration is for an Amazon S3 Bucket. ' }),
      )
      .exactOptional(),
    snsTopic: z
      .intersection(
        SnsTopicConfigurationSchema,
        z
          .any()
          .meta({ description: 'The access control configuration is for an Amazon SNS topic' }),
      )
      .exactOptional(),
    sqsQueue: z
      .intersection(
        SqsQueueConfigurationSchema,
        z
          .any()
          .meta({ description: 'The access control configuration is for an Amazon SQS queue. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Access control configuration structures for your resource. You specify the configuration as a type-value pair. You can specify only one type of access control configuration.',
  })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const AnalyzerArnSchema = z
  .string()
  .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)

export type AnalyzerArn = z.infer<typeof AnalyzerArnSchema>

export const CreateAnalyzerResponseSchema = z
  .object({
    arn: z
      .intersection(
        AnalyzerArnSchema,
        z.any().meta({ description: 'The ARN of the analyzer that was created by the request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to the request to create an analyzer.' })

export type CreateAnalyzerResponse = z.infer<typeof CreateAnalyzerResponseSchema>

export const NameSchema = z
  .string()
  .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
  .min(1)
  .max(255)

export type Name = z.infer<typeof NameSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const ValueListSchema = z.array(StringSchema).min(1).max(20)

export type ValueList = z.infer<typeof ValueListSchema>

export const CriterionSchema = z
  .object({
    eq: z
      .intersection(
        ValueListSchema,
        z
          .any()
          .meta({
            description: 'An "equals" operator to match for the filter used to create the rule.',
          }),
      )
      .exactOptional(),
    neq: z
      .intersection(
        ValueListSchema,
        z
          .any()
          .meta({
            description: 'A "not equals" operator to match for the filter used to create the rule.',
          }),
      )
      .exactOptional(),
    contains: z
      .intersection(
        ValueListSchema,
        z
          .any()
          .meta({
            description: 'A "contains" operator to match for the filter used to create the rule.',
          }),
      )
      .exactOptional(),
    exists: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'An "exists" operator to match for the filter used to create the rule. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The criteria to use in the filter that defines the archive rule. For more information on available filter keys, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a>.',
  })

export type Criterion = z.infer<typeof CriterionSchema>

export const FilterCriteriaMapSchema = z.record(z.string(), CriterionSchema)

export type FilterCriteriaMap = z.infer<typeof FilterCriteriaMapSchema>

export const InlineArchiveRuleSchema = z
  .object({
    ruleName: z.intersection(NameSchema, z.any().meta({ description: 'The name of the rule.' })),
    filter: z.intersection(
      FilterCriteriaMapSchema,
      z.any().meta({ description: 'The condition and values for a criterion.' }),
    ),
  })
  .meta({
    description:
      'An criterion statement in an archive rule. Each archive rule may have multiple criteria.',
  })

export type InlineArchiveRule = z.infer<typeof InlineArchiveRuleSchema>

export const ConfigurationsMapSchema = z.record(z.string(), ConfigurationSchema)

export type ConfigurationsMap = z.infer<typeof ConfigurationsMapSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AccessPreviewStatusSchema = z.enum(['COMPLETED', 'CREATING', 'FAILED'])

export type AccessPreviewStatus = z.infer<typeof AccessPreviewStatusSchema>

export const AccessPreviewStatusReasonCodeSchema = z.enum([
  'INTERNAL_ERROR',
  'INVALID_CONFIGURATION',
])

export type AccessPreviewStatusReasonCode = z.infer<typeof AccessPreviewStatusReasonCodeSchema>

export const AccessPreviewStatusReasonSchema = z
  .object({
    code: z.intersection(
      AccessPreviewStatusReasonCodeSchema,
      z
        .any()
        .meta({ description: 'The reason code for the current status of the access preview.' }),
    ),
  })
  .meta({
    description:
      'Provides more details about the current status of the access preview. For example, if the creation of the access preview fails, a <code>Failed</code> status is returned. This failure can be due to an internal issue with the analysis or due to an invalid proposed resource configuration.',
  })

export type AccessPreviewStatusReason = z.infer<typeof AccessPreviewStatusReasonSchema>

export const AccessPreviewSchema = z
  .object({
    id: z.intersection(
      AccessPreviewIdSchema,
      z.any().meta({ description: 'The unique ID for the access preview.' }),
    ),
    analyzerArn: z.intersection(
      AnalyzerArnSchema,
      z.any().meta({ description: 'The ARN of the analyzer used to generate the access preview.' }),
    ),
    configurations: z.intersection(
      ConfigurationsMapSchema,
      z
        .any()
        .meta({ description: 'A map of resource ARNs for the proposed resource configuration.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the access preview was created.' }),
    ),
    status: z.intersection(
      AccessPreviewStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the access preview.</p> <ul> <li> <p> <code>Creating</code> - The access preview creation is in progress.</p> </li> <li> <p> <code>Completed</code> - The access preview is complete. You can preview findings for external access to the resource.</p> </li> <li> <p> <code>Failed</code> - The access preview creation has failed.</p> </li> </ul>',
        }),
    ),
    statusReason: z
      .intersection(
        AccessPreviewStatusReasonSchema,
        z
          .any()
          .meta({
            description:
              '<p>Provides more details about the current status of the access preview.</p> <p>For example, if the creation of the access preview fails, a <code>Failed</code> status is returned. This failure can be due to an internal issue with the analysis or due to an invalid resource configuration.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an access preview.' })

export type AccessPreview = z.infer<typeof AccessPreviewSchema>

export const GetAccessPreviewResponseSchema = z.object({
  accessPreview: z.intersection(
    AccessPreviewSchema,
    z.any().meta({ description: 'An object that contains information about the access preview.' }),
  ),
})

export type GetAccessPreviewResponse = z.infer<typeof GetAccessPreviewResponseSchema>

export const ResourceArnSchema = z.string().regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ResourceTypeSchema = z.enum([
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

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ActionListSchema = z.array(StringSchema)

export type ActionList = z.infer<typeof ActionListSchema>

export const SharedViaListSchema = z.array(StringSchema)

export type SharedViaList = z.infer<typeof SharedViaListSchema>

export const FindingStatusSchema = z.enum(['ACTIVE', 'ARCHIVED', 'RESOLVED'])

export type FindingStatus = z.infer<typeof FindingStatusSchema>

export const AnalyzedResourceSchema = z
  .object({
    resourceArn: z.intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The ARN of the resource that was analyzed.' }),
    ),
    resourceType: z.intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The type of the resource that was analyzed.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the finding was created.' }),
    ),
    analyzedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the resource was analyzed.' }),
    ),
    updatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the finding was updated.' }),
    ),
    isPublic: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the policy that generated the finding grants public access to the resource.',
        }),
    ),
    actions: z
      .intersection(
        ActionListSchema,
        z
          .any()
          .meta({
            description:
              'The actions that an external principal is granted permission to use by the policy that generated the finding.',
          }),
      )
      .exactOptional(),
    sharedVia: z
      .intersection(
        SharedViaListSchema,
        z
          .any()
          .meta({
            description:
              'Indicates how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        FindingStatusSchema,
        z
          .any()
          .meta({
            description: 'The current status of the finding generated from the analyzed resource.',
          }),
      )
      .exactOptional(),
    resourceOwnerAccount: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services account ID that owns the resource.' }),
    ),
    error: z
      .intersection(StringSchema, z.any().meta({ description: 'An error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the analyzed resource.' })

export type AnalyzedResource = z.infer<typeof AnalyzedResourceSchema>

export const GetAnalyzedResourceResponseSchema = z
  .object({
    resource: z
      .intersection(
        AnalyzedResourceSchema,
        z
          .any()
          .meta({
            description:
              'An <code>AnalyzedResource</code> object that contains information that IAM Access Analyzer found when it analyzed the resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to the request.' })

export type GetAnalyzedResourceResponse = z.infer<typeof GetAnalyzedResourceResponseSchema>

export const TypeSchema = z.enum(['ACCOUNT', 'ORGANIZATION'])

export type Type = z.infer<typeof TypeSchema>

export const TagsMapSchema = z.record(z.string(), StringSchema)

export type TagsMap = z.infer<typeof TagsMapSchema>

export const AnalyzerStatusSchema = z.enum(['ACTIVE', 'CREATING', 'DISABLED', 'FAILED'])

export type AnalyzerStatus = z.infer<typeof AnalyzerStatusSchema>

export const ReasonCodeSchema = z.enum([
  'AWS_SERVICE_ACCESS_DISABLED',
  'DELEGATED_ADMINISTRATOR_DEREGISTERED',
  'ORGANIZATION_DELETED',
  'SERVICE_LINKED_ROLE_CREATION_FAILED',
])

export type ReasonCode = z.infer<typeof ReasonCodeSchema>

export const StatusReasonSchema = z
  .object({
    code: z.intersection(
      ReasonCodeSchema,
      z.any().meta({ description: 'The reason code for the current status of the analyzer.' }),
    ),
  })
  .meta({
    description:
      'Provides more details about the current status of the analyzer. For example, if the creation for the analyzer fails, a <code>Failed</code> status is returned. For an analyzer with organization as the type, this failure can be due to an issue with creating the service-linked roles required in the member accounts of the Amazon Web Services organization.',
  })

export type StatusReason = z.infer<typeof StatusReasonSchema>

export const AnalyzerSummarySchema = z
  .object({
    arn: z.intersection(
      AnalyzerArnSchema,
      z.any().meta({ description: 'The ARN of the analyzer.' }),
    ),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the analyzer.' })),
    type: z.intersection(
      TypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of analyzer, which corresponds to the zone of trust chosen for the analyzer.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp for the time at which the analyzer was created.' }),
    ),
    lastResourceAnalyzed: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The resource that was most recently analyzed by the analyzer.' }),
      )
      .exactOptional(),
    lastResourceAnalyzedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which the most recently analyzed resource was analyzed.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'The tags added to the analyzer.' }))
      .exactOptional(),
    status: z.intersection(
      AnalyzerStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the analyzer. An <code>Active</code> analyzer successfully monitors supported resources and generates new findings. The analyzer is <code>Disabled</code> when a user action, such as removing trusted access for Identity and Access Management Access Analyzer from Organizations, causes the analyzer to stop generating new findings. The status is <code>Creating</code> when the analyzer creation is in progress and <code>Failed</code> when the analyzer creation has failed. ',
        }),
    ),
    statusReason: z
      .intersection(
        StatusReasonSchema,
        z
          .any()
          .meta({
            description:
              'The <code>statusReason</code> provides more details about the current status of the analyzer. For example, if the creation for the analyzer fails, a <code>Failed</code> status is returned. For an analyzer with organization as the type, this failure can be due to an issue with creating the service-linked roles required in the member accounts of the Amazon Web Services organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the analyzer.' })

export type AnalyzerSummary = z.infer<typeof AnalyzerSummarySchema>

export const GetAnalyzerResponseSchema = z
  .object({
    analyzer: z.intersection(
      AnalyzerSummarySchema,
      z
        .any()
        .meta({
          description:
            'An <code>AnalyzerSummary</code> object that contains information about the analyzer.',
        }),
    ),
  })
  .meta({ description: 'The response to the request.' })

export type GetAnalyzerResponse = z.infer<typeof GetAnalyzerResponseSchema>

export const ArchiveRuleSummarySchema = z
  .object({
    ruleName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the archive rule.' }),
    ),
    filter: z.intersection(
      FilterCriteriaMapSchema,
      z.any().meta({ description: 'A filter used to define the archive rule.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the archive rule was created.' }),
    ),
    updatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the archive rule was last updated.' }),
    ),
  })
  .meta({ description: 'Contains information about an archive rule.' })

export type ArchiveRuleSummary = z.infer<typeof ArchiveRuleSummarySchema>

export const GetArchiveRuleResponseSchema = z
  .object({ archiveRule: ArchiveRuleSummarySchema })
  .meta({ description: 'The response to the request.' })

export type GetArchiveRuleResponse = z.infer<typeof GetArchiveRuleResponseSchema>

export const FindingIdSchema = z.string()

export type FindingId = z.infer<typeof FindingIdSchema>

export const PrincipalMapSchema = z.record(z.string(), StringSchema)

export type PrincipalMap = z.infer<typeof PrincipalMapSchema>

export const ConditionKeyMapSchema = z.record(z.string(), StringSchema)

export type ConditionKeyMap = z.infer<typeof ConditionKeyMapSchema>

export const FindingSourceTypeSchema = z.enum([
  'POLICY',
  'BUCKET_ACL',
  'S3_ACCESS_POINT',
  'S3_ACCESS_POINT_ACCOUNT',
])

export type FindingSourceType = z.infer<typeof FindingSourceTypeSchema>

export const FindingSourceDetailSchema = z
  .object({
    accessPointArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the access point that generated the finding. The ARN format depends on whether the ARN represents an access point or a multi-region access point.',
          }),
      )
      .exactOptional(),
    accessPointAccount: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The account of the cross-account access point that generated the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Includes details about how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
  })

export type FindingSourceDetail = z.infer<typeof FindingSourceDetailSchema>

export const FindingSourceSchema = z
  .object({
    type: z.intersection(
      FindingSourceTypeSchema,
      z.any().meta({ description: 'Indicates the type of access that generated the finding.' }),
    ),
    detail: z
      .intersection(
        FindingSourceDetailSchema,
        z
          .any()
          .meta({
            description:
              'Includes details about how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The source of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
  })

export type FindingSource = z.infer<typeof FindingSourceSchema>

export const FindingSourceListSchema = z.array(FindingSourceSchema)

export type FindingSourceList = z.infer<typeof FindingSourceListSchema>

export const FindingSchema = z
  .object({
    id: z.intersection(FindingIdSchema, z.any().meta({ description: 'The ID of the finding.' })),
    principal: z
      .intersection(
        PrincipalMapSchema,
        z
          .any()
          .meta({
            description:
              'The external principal that access to a resource within the zone of trust.',
          }),
      )
      .exactOptional(),
    action: z
      .intersection(
        ActionListSchema,
        z
          .any()
          .meta({
            description:
              'The action in the analyzed policy statement that an external principal has permission to use.',
          }),
      )
      .exactOptional(),
    resource: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The resource that an external principal has access to.' }),
      )
      .exactOptional(),
    isPublic: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the policy that generated the finding allows public access to the resource.',
          }),
      )
      .exactOptional(),
    resourceType: z.intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The type of the resource identified in the finding.' }),
    ),
    condition: z.intersection(
      ConditionKeyMapSchema,
      z
        .any()
        .meta({
          description: 'The condition in the analyzed policy statement that resulted in a finding.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the finding was generated.' }),
    ),
    analyzedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the resource was analyzed.' }),
    ),
    updatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the finding was updated.' }),
    ),
    status: z.intersection(
      FindingStatusSchema,
      z.any().meta({ description: 'The current status of the finding.' }),
    ),
    resourceOwnerAccount: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services account ID that owns the resource.' }),
    ),
    error: z.intersection(StringSchema, z.any().meta({ description: 'An error.' })).exactOptional(),
    sources: z
      .intersection(
        FindingSourceListSchema,
        z
          .any()
          .meta({
            description:
              'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a finding.' })

export type Finding = z.infer<typeof FindingSchema>

export const GetFindingResponseSchema = z
  .object({
    finding: z
      .intersection(
        FindingSchema,
        z
          .any()
          .meta({ description: 'A <code>finding</code> object that contains finding details.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to the request.' })

export type GetFindingResponse = z.infer<typeof GetFindingResponseSchema>

export const JobIdSchema = z.string()

export type JobId = z.infer<typeof JobIdSchema>

export const JobStatusSchema = z.enum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'CANCELED'])

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobErrorCodeSchema = z.enum([
  'AUTHORIZATION_ERROR',
  'RESOURCE_NOT_FOUND_ERROR',
  'SERVICE_QUOTA_EXCEEDED_ERROR',
  'SERVICE_ERROR',
])

export type JobErrorCode = z.infer<typeof JobErrorCodeSchema>

export const JobErrorSchema = z
  .object({
    code: z.intersection(JobErrorCodeSchema, z.any().meta({ description: 'The job error code.' })),
    message: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specific information about the error. For example, which service quota was exceeded or which resource was not found.',
        }),
    ),
  })
  .meta({ description: 'Contains the details about the policy generation error.' })

export type JobError = z.infer<typeof JobErrorSchema>

export const JobDetailsSchema = z
  .object({
    jobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
        }),
    ),
    status: z.intersection(
      JobStatusSchema,
      z.any().meta({ description: 'The status of the job request.' }),
    ),
    startedOn: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp of when the job was started.' }),
    ),
    completedOn: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'A timestamp of when the job was completed.' }),
      )
      .exactOptional(),
    jobError: z
      .intersection(
        JobErrorSchema,
        z.any().meta({ description: 'The job error for the policy generation request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the policy generation request.' })

export type JobDetails = z.infer<typeof JobDetailsSchema>

export const GeneratedPolicySchema = z
  .object({
    policy: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The text to use as the content for the new policy. The policy is created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreatePolicy.html">CreatePolicy</a> action.',
        }),
    ),
  })
  .meta({ description: 'Contains the text for the generated policy.' })

export type GeneratedPolicy = z.infer<typeof GeneratedPolicySchema>

export const GeneratedPolicyListSchema = z.array(GeneratedPolicySchema)

export type GeneratedPolicyList = z.infer<typeof GeneratedPolicyListSchema>

export const GeneratedPolicyResultSchema = z
  .object({
    properties: z
      .any()
      .meta({
        description:
          'A <code>GeneratedPolicyProperties</code> object that contains properties of the generated policy.',
      }),
    generatedPolicies: z
      .intersection(
        GeneratedPolicyListSchema,
        z
          .any()
          .meta({
            description:
              'The text to use as the content for the new policy. The policy is created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreatePolicy.html">CreatePolicy</a> action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the text for the generated policy and its details.' })

export type GeneratedPolicyResult = z.infer<typeof GeneratedPolicyResultSchema>

export const GetGeneratedPolicyResponseSchema = z.object({
  jobDetails: z.intersection(
    JobDetailsSchema,
    z
      .any()
      .meta({
        description:
          'A <code>GeneratedPolicyDetails</code> object that contains details about the generated policy.',
      }),
  ),
  generatedPolicyResult: z.intersection(
    GeneratedPolicyResultSchema,
    z
      .any()
      .meta({
        description:
          'A <code>GeneratedPolicyResult</code> object that contains the generated policies and associated details.',
      }),
  ),
})

export type GetGeneratedPolicyResponse = z.infer<typeof GetGeneratedPolicyResponseSchema>

export const AccessPreviewFindingIdSchema = z.string()

export type AccessPreviewFindingId = z.infer<typeof AccessPreviewFindingIdSchema>

export const FindingChangeTypeSchema = z.enum(['CHANGED', 'NEW', 'UNCHANGED'])

export type FindingChangeType = z.infer<typeof FindingChangeTypeSchema>

export const AccessPreviewFindingSchema = z
  .object({
    id: z.intersection(
      AccessPreviewFindingIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the access preview finding. This ID uniquely identifies the element in the list of access preview findings and is not related to the finding ID in Access Analyzer.',
        }),
    ),
    existingFindingId: z
      .intersection(
        FindingIdSchema,
        z
          .any()
          .meta({
            description:
              'The existing ID of the finding in IAM Access Analyzer, provided only for existing findings.',
          }),
      )
      .exactOptional(),
    existingFindingStatus: z
      .intersection(
        FindingStatusSchema,
        z
          .any()
          .meta({
            description: 'The existing status of the finding, provided only for existing findings.',
          }),
      )
      .exactOptional(),
    principal: z
      .intersection(
        PrincipalMapSchema,
        z
          .any()
          .meta({
            description:
              'The external principal that has access to a resource within the zone of trust.',
          }),
      )
      .exactOptional(),
    action: z
      .intersection(
        ActionListSchema,
        z
          .any()
          .meta({
            description:
              'The action in the analyzed policy statement that an external principal has permission to perform.',
          }),
      )
      .exactOptional(),
    condition: z
      .intersection(
        ConditionKeyMapSchema,
        z
          .any()
          .meta({
            description:
              'The condition in the analyzed policy statement that resulted in a finding.',
          }),
      )
      .exactOptional(),
    resource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The resource that an external principal has access to. This is the resource associated with the access preview.',
          }),
      )
      .exactOptional(),
    isPublic: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the policy that generated the finding allows public access to the resource.',
          }),
      )
      .exactOptional(),
    resourceType: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({ description: 'The type of the resource that can be accessed in the finding.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the access preview finding was created.' }),
    ),
    changeType: z.intersection(
      FindingChangeTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Provides context on how the access preview finding compares to existing access identified in IAM Access Analyzer.</p> <ul> <li> <p> <code>New</code> - The finding is for newly-introduced access.</p> </li> <li> <p> <code>Unchanged</code> - The preview finding is an existing finding that would remain unchanged.</p> </li> <li> <p> <code>Changed</code> - The preview finding is an existing finding with a change in status.</p> </li> </ul> <p>For example, a <code>Changed</code> finding with preview status <code>Resolved</code> and existing status <code>Active</code> indicates the existing <code>Active</code> finding would become <code>Resolved</code> as a result of the proposed permissions change.</p>',
        }),
    ),
    status: z.intersection(
      FindingStatusSchema,
      z
        .any()
        .meta({
          description:
            'The preview status of the finding. This is what the status of the finding would be after permissions deployment. For example, a <code>Changed</code> finding with preview status <code>Resolved</code> and existing status <code>Active</code> indicates the existing <code>Active</code> finding would become <code>Resolved</code> as a result of the proposed permissions change.',
        }),
    ),
    resourceOwnerAccount: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
        }),
    ),
    error: z.intersection(StringSchema, z.any().meta({ description: 'An error.' })).exactOptional(),
    sources: z
      .intersection(
        FindingSourceListSchema,
        z
          .any()
          .meta({
            description:
              'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An access preview finding generated by the access preview.' })

export type AccessPreviewFinding = z.infer<typeof AccessPreviewFindingSchema>

export const AccessPreviewFindingsListSchema = z.array(AccessPreviewFindingSchema)

export type AccessPreviewFindingsList = z.infer<typeof AccessPreviewFindingsListSchema>

export const TokenSchema = z.string()

export type Token = z.infer<typeof TokenSchema>

export const ListAccessPreviewFindingsResponseSchema = z.object({
  findings: z.intersection(
    AccessPreviewFindingsListSchema,
    z
      .any()
      .meta({
        description: 'A list of access preview findings that match the specified filter criteria.',
      }),
  ),
  nextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A token used for pagination of results returned.' }),
    )
    .exactOptional(),
})

export type ListAccessPreviewFindingsResponse = z.infer<
  typeof ListAccessPreviewFindingsResponseSchema
>

export const AccessPreviewSummarySchema = z
  .object({
    id: z.intersection(
      AccessPreviewIdSchema,
      z.any().meta({ description: 'The unique ID for the access preview.' }),
    ),
    analyzerArn: z.intersection(
      AnalyzerArnSchema,
      z.any().meta({ description: 'The ARN of the analyzer used to generate the access preview.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the access preview was created.' }),
    ),
    status: z.intersection(
      AccessPreviewStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the access preview.</p> <ul> <li> <p> <code>Creating</code> - The access preview creation is in progress.</p> </li> <li> <p> <code>Completed</code> - The access preview is complete and previews the findings for external access to the resource.</p> </li> <li> <p> <code>Failed</code> - The access preview creation has failed.</p> </li> </ul>',
        }),
    ),
    statusReason: AccessPreviewStatusReasonSchema.exactOptional(),
  })
  .meta({ description: 'Contains a summary of information about an access preview.' })

export type AccessPreviewSummary = z.infer<typeof AccessPreviewSummarySchema>

export const AccessPreviewsListSchema = z.array(AccessPreviewSummarySchema)

export type AccessPreviewsList = z.infer<typeof AccessPreviewsListSchema>

export const ListAccessPreviewsResponseSchema = z.object({
  accessPreviews: z.intersection(
    AccessPreviewsListSchema,
    z.any().meta({ description: 'A list of access previews retrieved for the analyzer.' }),
  ),
  nextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A token used for pagination of results returned.' }),
    )
    .exactOptional(),
})

export type ListAccessPreviewsResponse = z.infer<typeof ListAccessPreviewsResponseSchema>

export const AnalyzedResourceSummarySchema = z
  .object({
    resourceArn: z.intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The ARN of the analyzed resource.' }),
    ),
    resourceOwnerAccount: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services account ID that owns the resource.' }),
    ),
    resourceType: z.intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The type of resource that was analyzed.' }),
    ),
  })
  .meta({ description: 'Contains the ARN of the analyzed resource.' })

export type AnalyzedResourceSummary = z.infer<typeof AnalyzedResourceSummarySchema>

export const AnalyzedResourcesListSchema = z.array(AnalyzedResourceSummarySchema)

export type AnalyzedResourcesList = z.infer<typeof AnalyzedResourcesListSchema>

export const ListAnalyzedResourcesResponseSchema = z
  .object({
    analyzedResources: z.intersection(
      AnalyzedResourcesListSchema,
      z.any().meta({ description: 'A list of resources that were analyzed.' }),
    ),
    nextToken: z
      .intersection(
        TokenSchema,
        z.any().meta({ description: 'A token used for pagination of results returned.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to the request.' })

export type ListAnalyzedResourcesResponse = z.infer<typeof ListAnalyzedResourcesResponseSchema>

export const AnalyzersListSchema = z.array(AnalyzerSummarySchema)

export type AnalyzersList = z.infer<typeof AnalyzersListSchema>

export const ListAnalyzersResponseSchema = z
  .object({
    analyzers: z.intersection(
      AnalyzersListSchema,
      z.any().meta({ description: 'The analyzers retrieved.' }),
    ),
    nextToken: z
      .intersection(
        TokenSchema,
        z.any().meta({ description: 'A token used for pagination of results returned.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to the request.' })

export type ListAnalyzersResponse = z.infer<typeof ListAnalyzersResponseSchema>

export const ArchiveRulesListSchema = z.array(ArchiveRuleSummarySchema)

export type ArchiveRulesList = z.infer<typeof ArchiveRulesListSchema>

export const ListArchiveRulesResponseSchema = z
  .object({
    archiveRules: z.intersection(
      ArchiveRulesListSchema,
      z.any().meta({ description: 'A list of archive rules created for the specified analyzer.' }),
    ),
    nextToken: z
      .intersection(
        TokenSchema,
        z.any().meta({ description: 'A token used for pagination of results returned.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to the request.' })

export type ListArchiveRulesResponse = z.infer<typeof ListArchiveRulesResponseSchema>

export const FindingSummarySchema = z
  .object({
    id: z.intersection(FindingIdSchema, z.any().meta({ description: 'The ID of the finding.' })),
    principal: z
      .intersection(
        PrincipalMapSchema,
        z
          .any()
          .meta({
            description:
              'The external principal that has access to a resource within the zone of trust.',
          }),
      )
      .exactOptional(),
    action: z
      .intersection(
        ActionListSchema,
        z
          .any()
          .meta({
            description:
              'The action in the analyzed policy statement that an external principal has permission to use.',
          }),
      )
      .exactOptional(),
    resource: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The resource that the external principal has access to.' }),
      )
      .exactOptional(),
    isPublic: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the finding reports a resource that has a policy that allows public access.',
          }),
      )
      .exactOptional(),
    resourceType: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of the resource that the external principal has access to.',
        }),
    ),
    condition: z.intersection(
      ConditionKeyMapSchema,
      z
        .any()
        .meta({
          description: 'The condition in the analyzed policy statement that resulted in a finding.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the finding was created.' }),
    ),
    analyzedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time at which the resource-based policy that generated the finding was analyzed.',
        }),
    ),
    updatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the finding was most recently updated.' }),
    ),
    status: z.intersection(
      FindingStatusSchema,
      z.any().meta({ description: 'The status of the finding.' }),
    ),
    resourceOwnerAccount: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services account ID that owns the resource.' }),
    ),
    error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error that resulted in an Error finding.' }),
      )
      .exactOptional(),
    sources: z
      .intersection(
        FindingSourceListSchema,
        z
          .any()
          .meta({
            description:
              'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a finding.' })

export type FindingSummary = z.infer<typeof FindingSummarySchema>

export const FindingsListSchema = z.array(FindingSummarySchema)

export type FindingsList = z.infer<typeof FindingsListSchema>

export const ListFindingsResponseSchema = z
  .object({
    findings: z.intersection(
      FindingsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of findings retrieved from the analyzer that match the filter criteria specified, if any.',
        }),
    ),
    nextToken: z
      .intersection(
        TokenSchema,
        z.any().meta({ description: 'A token used for pagination of results returned.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to the request.' })

export type ListFindingsResponse = z.infer<typeof ListFindingsResponseSchema>

export const OrderBySchema = z.enum(['ASC', 'DESC'])

export type OrderBy = z.infer<typeof OrderBySchema>

export const PrincipalArnSchema = z.string().regex(/arn:[^:]*:iam::[^:]*:(role|user)\/.{1,576}/)

export type PrincipalArn = z.infer<typeof PrincipalArnSchema>

export const PolicyGenerationSchema = z
  .object({
    jobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
        }),
    ),
    principalArn: z.intersection(
      PrincipalArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the IAM entity (user or role) for which you are generating a policy.',
        }),
    ),
    status: z.intersection(
      JobStatusSchema,
      z.any().meta({ description: 'The status of the policy generation request.' }),
    ),
    startedOn: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp of when the policy generation started.' }),
    ),
    completedOn: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'A timestamp of when the policy generation was completed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the policy generation status and properties.' })

export type PolicyGeneration = z.infer<typeof PolicyGenerationSchema>

export const PolicyGenerationListSchema = z.array(PolicyGenerationSchema)

export type PolicyGenerationList = z.infer<typeof PolicyGenerationListSchema>

export const ListPolicyGenerationsResponseSchema = z.object({
  policyGenerations: z.intersection(
    PolicyGenerationListSchema,
    z
      .any()
      .meta({
        description:
          'A <code>PolicyGeneration</code> object that contains details about the generated policy.',
      }),
  ),
  nextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A token used for pagination of results returned.' }),
    )
    .exactOptional(),
})

export type ListPolicyGenerationsResponse = z.infer<typeof ListPolicyGenerationsResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'The tags that are applied to the specified resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to the request.' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const StartPolicyGenerationResponseSchema = z.object({
  jobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
      }),
  ),
})

export type StartPolicyGenerationResponse = z.infer<typeof StartPolicyGenerationResponseSchema>

export const CloudTrailArnSchema = z
  .string()
  .regex(/arn:[^:]*:cloudtrail:[^:]*:[^:]*:trail\/.{1,576}/)

export type CloudTrailArn = z.infer<typeof CloudTrailArnSchema>

export const RegionListSchema = z.array(StringSchema)

export type RegionList = z.infer<typeof RegionListSchema>

export const TrailSchema = z
  .object({
    cloudTrailArn: z.intersection(
      CloudTrailArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the ARN of the trail. The format of a trail ARN is <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code>.',
        }),
    ),
    regions: z
      .intersection(
        RegionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of regions to get CloudTrail data from and analyze to generate a policy.',
          }),
      )
      .exactOptional(),
    allRegions: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Possible values are <code>true</code> or <code>false</code>. If set to <code>true</code>, IAM Access Analyzer retrieves CloudTrail data from all regions to analyze and generate a policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains details about the CloudTrail trail being analyzed to generate a policy.',
  })

export type Trail = z.infer<typeof TrailSchema>

export const TrailListSchema = z.array(TrailSchema)

export type TrailList = z.infer<typeof TrailListSchema>

export const RoleArnSchema = z.string().regex(/arn:[^:]*:iam::[^:]*:role\/.{1,576}/)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const TagResourceResponseSchema = z
  .object({})
  .meta({ description: 'The response to the request.' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z
  .object({})
  .meta({ description: 'The response to the request.' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const ValidatePolicyFindingTypeSchema = z.enum([
  'ERROR',
  'SECURITY_WARNING',
  'SUGGESTION',
  'WARNING',
])

export type ValidatePolicyFindingType = z.infer<typeof ValidatePolicyFindingTypeSchema>

export const IssueCodeSchema = z.string()

export type IssueCode = z.infer<typeof IssueCodeSchema>

export const LearnMoreLinkSchema = z.string()

export type LearnMoreLink = z.infer<typeof LearnMoreLinkSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const SubstringSchema = z
  .object({
    start: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The start index of the substring, starting from 0.' }),
    ),
    length: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The length of the substring.' }),
    ),
  })
  .meta({ description: 'A reference to a substring of a literal string in a JSON document.' })

export type Substring = z.infer<typeof SubstringSchema>

export const PathElementSchema = z
  .object({
    index: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Refers to an index in a JSON array.' }),
      )
      .exactOptional(),
    key: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Refers to a key in a JSON object.' }),
      )
      .exactOptional(),
    substring: z
      .intersection(
        SubstringSchema,
        z
          .any()
          .meta({ description: 'Refers to a substring of a literal string in a JSON object.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Refers to the value associated with a given key in a JSON object.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A single element in a path through the JSON representation of a policy.' })

export type PathElement = z.infer<typeof PathElementSchema>

export const PathElementListSchema = z.array(PathElementSchema)

export type PathElementList = z.infer<typeof PathElementListSchema>

export const PositionSchema = z
  .object({
    line: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The line of the position, starting from 1.' }),
    ),
    column: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The column of the position, starting from 0.' }),
    ),
    offset: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The offset within the policy that corresponds to the position, starting from 0.',
        }),
    ),
  })
  .meta({ description: 'A position in a policy.' })

export type Position = z.infer<typeof PositionSchema>

export const SpanSchema = z
  .object({
    start: z.intersection(
      PositionSchema,
      z.any().meta({ description: 'The start position of the span (inclusive).' }),
    ),
    end: z.intersection(
      PositionSchema,
      z.any().meta({ description: 'The end position of the span (exclusive).' }),
    ),
  })
  .meta({
    description:
      'A span in a policy. The span consists of a start position (inclusive) and end position (exclusive).',
  })

export type Span = z.infer<typeof SpanSchema>

export const LocationSchema = z
  .object({
    path: z.intersection(
      PathElementListSchema,
      z
        .any()
        .meta({ description: 'A path in a policy, represented as a sequence of path elements.' }),
    ),
    span: z.intersection(SpanSchema, z.any().meta({ description: 'A span in a policy.' })),
  })
  .meta({
    description:
      'A location in a policy that is represented as a path through the JSON representation and a corresponding span.',
  })

export type Location = z.infer<typeof LocationSchema>

export const LocationListSchema = z.array(LocationSchema)

export type LocationList = z.infer<typeof LocationListSchema>

export const ValidatePolicyFindingSchema = z
  .object({
    findingDetails: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A localized message that explains the finding and provides guidance on how to address it.',
        }),
    ),
    findingType: z.intersection(
      ValidatePolicyFindingTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The impact of the finding.</p> <p>Security warnings report when the policy allows access that we consider overly permissive.</p> <p>Errors report when a part of the policy is not functional.</p> <p>Warnings report non-security issues when a policy does not conform to policy writing best practices.</p> <p>Suggestions recommend stylistic improvements in the policy that do not impact access.</p>',
        }),
    ),
    issueCode: z.intersection(
      IssueCodeSchema,
      z
        .any()
        .meta({
          description:
            'The issue code provides an identifier of the issue associated with this finding.',
        }),
    ),
    learnMoreLink: z.intersection(
      LearnMoreLinkSchema,
      z
        .any()
        .meta({ description: 'A link to additional documentation about the type of finding.' }),
    ),
    locations: z.intersection(
      LocationListSchema,
      z
        .any()
        .meta({
          description:
            'The list of locations in the policy document that are related to the finding. The issue code provides a summary of an issue identified by the finding.',
        }),
    ),
  })
  .meta({
    description:
      'A finding in a policy. Each finding is an actionable recommendation that can be used to improve the policy.',
  })

export type ValidatePolicyFinding = z.infer<typeof ValidatePolicyFindingSchema>

export const ValidatePolicyFindingListSchema = z.array(ValidatePolicyFindingSchema)

export type ValidatePolicyFindingList = z.infer<typeof ValidatePolicyFindingListSchema>

export const ValidatePolicyResponseSchema = z.object({
  findings: z.intersection(
    ValidatePolicyFindingListSchema,
    z
      .any()
      .meta({
        description:
          'The list of findings in a policy returned by IAM Access Analyzer based on its suite of policy checks.',
      }),
  ),
  nextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A token used for pagination of results returned.' }),
    )
    .exactOptional(),
})

export type ValidatePolicyResponse = z.infer<typeof ValidatePolicyResponseSchema>

export const AccessPointArnSchema = z.string().regex(/arn:[^:]*:s3:[^:]*:[^:]*:accesspoint\/.*/)

export type AccessPointArn = z.infer<typeof AccessPointArnSchema>

export const ApplyArchiveRuleRequestSchema = z
  .object({
    analyzerArn: z.intersection(
      AnalyzerArnSchema,
      z.any().meta({ description: 'The Amazon resource name (ARN) of the analyzer.' }),
    ),
    ruleName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the rule to apply.' }),
    ),
    clientToken: z
      .intersection(StringSchema, z.any().meta({ description: 'A client token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Retroactively applies an archive rule.' })

export type ApplyArchiveRuleRequest = z.infer<typeof ApplyArchiveRuleRequestSchema>

export const CancelPolicyGenerationRequestSchema = z.object({})

export type CancelPolicyGenerationRequest = z.infer<typeof CancelPolicyGenerationRequestSchema>

export const CloudTrailDetailsSchema = z
  .object({
    trails: z.intersection(
      TrailListSchema,
      z
        .any()
        .meta({ description: 'A <code>Trail</code> object that contains settings for a trail.' }),
    ),
    accessRole: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and service last accessed information.',
        }),
    ),
    startTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
        }),
    ),
    endTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about CloudTrail access.' })

export type CloudTrailDetails = z.infer<typeof CloudTrailDetailsSchema>

export const TrailPropertiesSchema = z
  .object({
    cloudTrailArn: z.intersection(
      CloudTrailArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the ARN of the trail. The format of a trail ARN is <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code>.',
        }),
    ),
    regions: z
      .intersection(
        RegionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of regions to get CloudTrail data from and analyze to generate a policy.',
          }),
      )
      .exactOptional(),
    allRegions: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Possible values are <code>true</code> or <code>false</code>. If set to <code>true</code>, IAM Access Analyzer retrieves CloudTrail data from all regions to analyze and generate a policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains details about the CloudTrail trail being analyzed to generate a policy.',
  })

export type TrailProperties = z.infer<typeof TrailPropertiesSchema>

export const TrailPropertiesListSchema = z.array(TrailPropertiesSchema)

export type TrailPropertiesList = z.infer<typeof TrailPropertiesListSchema>

export const CloudTrailPropertiesSchema = z
  .object({
    trailProperties: z.intersection(
      TrailPropertiesListSchema,
      z
        .any()
        .meta({
          description:
            'A <code>TrailProperties</code> object that contains settings for trail properties.',
        }),
    ),
    startTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
        }),
    ),
    endTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
        }),
    ),
  })
  .meta({ description: 'Contains information about CloudTrail access.' })

export type CloudTrailProperties = z.infer<typeof CloudTrailPropertiesSchema>

export const ConfigurationsMapKeySchema = z.string()

export type ConfigurationsMapKey = z.infer<typeof ConfigurationsMapKeySchema>

export const CreateAccessPreviewRequestSchema = z.object({
  analyzerArn: z.intersection(
    AnalyzerArnSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
      }),
  ),
  configurations: z.intersection(
    ConfigurationsMapSchema,
    z
      .any()
      .meta({
        description:
          'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
      }),
  ),
  clientToken: z
    .intersection(StringSchema, z.any().meta({ description: 'A client token.' }))
    .exactOptional(),
})

export type CreateAccessPreviewRequest = z.infer<typeof CreateAccessPreviewRequestSchema>

export const InlineArchiveRulesListSchema = z.array(InlineArchiveRuleSchema)

export type InlineArchiveRulesList = z.infer<typeof InlineArchiveRulesListSchema>

export const CreateAnalyzerRequestSchema = z
  .object({
    analyzerName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the analyzer to create.' }),
    ),
    type: z.intersection(
      TypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
        }),
    ),
    archiveRules: z
      .intersection(
        InlineArchiveRulesListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'The tags to apply to the analyzer.' }),
      )
      .exactOptional(),
    clientToken: z
      .intersection(StringSchema, z.any().meta({ description: 'A client token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Creates an analyzer.' })

export type CreateAnalyzerRequest = z.infer<typeof CreateAnalyzerRequestSchema>

export const CreateArchiveRuleRequestSchema = z
  .object({
    ruleName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the rule to create.' }),
    ),
    filter: z.intersection(
      FilterCriteriaMapSchema,
      z.any().meta({ description: 'The criteria for the rule.' }),
    ),
    clientToken: z
      .intersection(StringSchema, z.any().meta({ description: 'A client token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Creates an archive rule.' })

export type CreateArchiveRuleRequest = z.infer<typeof CreateArchiveRuleRequestSchema>

export const DeleteAnalyzerRequestSchema = z
  .object({})
  .meta({ description: 'Deletes an analyzer.' })

export type DeleteAnalyzerRequest = z.infer<typeof DeleteAnalyzerRequestSchema>

export const DeleteArchiveRuleRequestSchema = z
  .object({})
  .meta({ description: 'Deletes an archive rule.' })

export type DeleteArchiveRuleRequest = z.infer<typeof DeleteArchiveRuleRequestSchema>

export const FindingIdListSchema = z.array(FindingIdSchema)

export type FindingIdList = z.infer<typeof FindingIdListSchema>

export const FindingStatusUpdateSchema = z.enum(['ACTIVE', 'ARCHIVED'])

export type FindingStatusUpdate = z.infer<typeof FindingStatusUpdateSchema>

export const GeneratedPolicyPropertiesSchema = z
  .object({
    isComplete: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'This value is set to <code>true</code> if the generated policy contains all possible actions for a service that IAM Access Analyzer identified from the CloudTrail trail that you specified, and <code>false</code> otherwise.',
          }),
      )
      .exactOptional(),
    principalArn: z.intersection(
      PrincipalArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the IAM entity (user or role) for which you are generating a policy.',
        }),
    ),
    cloudTrailProperties: z
      .intersection(
        CloudTrailPropertiesSchema,
        z
          .any()
          .meta({
            description: 'Lists details about the <code>Trail</code> used to generated policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the generated policy details.' })

export type GeneratedPolicyProperties = z.infer<typeof GeneratedPolicyPropertiesSchema>

export const GetAccessPreviewRequestSchema = z.object({})

export type GetAccessPreviewRequest = z.infer<typeof GetAccessPreviewRequestSchema>

export const GetAnalyzedResourceRequestSchema = z
  .object({})
  .meta({ description: 'Retrieves an analyzed resource.' })

export type GetAnalyzedResourceRequest = z.infer<typeof GetAnalyzedResourceRequestSchema>

export const GetAnalyzerRequestSchema = z.object({}).meta({ description: 'Retrieves an analyzer.' })

export type GetAnalyzerRequest = z.infer<typeof GetAnalyzerRequestSchema>

export const GetArchiveRuleRequestSchema = z
  .object({})
  .meta({ description: 'Retrieves an archive rule.' })

export type GetArchiveRuleRequest = z.infer<typeof GetArchiveRuleRequestSchema>

export const GetFindingRequestSchema = z.object({}).meta({ description: 'Retrieves a finding.' })

export type GetFindingRequest = z.infer<typeof GetFindingRequestSchema>

export const GetGeneratedPolicyRequestSchema = z.object({})

export type GetGeneratedPolicyRequest = z.infer<typeof GetGeneratedPolicyRequestSchema>

export const KmsConstraintsKeySchema = z.string()

export type KmsConstraintsKey = z.infer<typeof KmsConstraintsKeySchema>

export const ListAccessPreviewFindingsRequestSchema = z.object({
  analyzerArn: z.intersection(
    AnalyzerArnSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
      }),
  ),
  filter: z
    .intersection(
      FilterCriteriaMapSchema,
      z.any().meta({ description: 'Criteria to filter the returned findings.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A token used for pagination of results returned.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
})

export type ListAccessPreviewFindingsRequest = z.infer<
  typeof ListAccessPreviewFindingsRequestSchema
>

export const ListAccessPreviewsRequestSchema = z.object({})

export type ListAccessPreviewsRequest = z.infer<typeof ListAccessPreviewsRequestSchema>

export const ListAnalyzedResourcesRequestSchema = z
  .object({
    analyzerArn: z.intersection(
      AnalyzerArnSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
        }),
    ),
    resourceType: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'The type of resource.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        TokenSchema,
        z.any().meta({ description: 'A token used for pagination of results returned.' }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum number of results to return in the response.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Retrieves a list of resources that have been analyzed.' })

export type ListAnalyzedResourcesRequest = z.infer<typeof ListAnalyzedResourcesRequestSchema>

export const ListAnalyzersRequestSchema = z
  .object({})
  .meta({ description: 'Retrieves a list of analyzers.' })

export type ListAnalyzersRequest = z.infer<typeof ListAnalyzersRequestSchema>

export const ListArchiveRulesRequestSchema = z
  .object({})
  .meta({ description: 'Retrieves a list of archive rules created for the specified analyzer.' })

export type ListArchiveRulesRequest = z.infer<typeof ListArchiveRulesRequestSchema>

export const SortCriteriaSchema = z
  .object({
    attributeName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the attribute to sort on.' }),
      )
      .exactOptional(),
    orderBy: z
      .intersection(
        OrderBySchema,
        z.any().meta({ description: 'The sort order, ascending or descending.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The criteria used to sort.' })

export type SortCriteria = z.infer<typeof SortCriteriaSchema>

export const ListFindingsRequestSchema = z
  .object({
    analyzerArn: z.intersection(
      AnalyzerArnSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
        }),
    ),
    filter: z
      .intersection(
        FilterCriteriaMapSchema,
        z.any().meta({ description: 'A filter to match for the findings to return.' }),
      )
      .exactOptional(),
    sort: z
      .intersection(
        SortCriteriaSchema,
        z.any().meta({ description: 'The sort order for the findings returned.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        TokenSchema,
        z.any().meta({ description: 'A token used for pagination of results returned.' }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum number of results to return in the response.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Retrieves a list of findings generated by the specified analyzer.' })

export type ListFindingsRequest = z.infer<typeof ListFindingsRequestSchema>

export const ListPolicyGenerationsRequestMaxResultsIntegerSchema = z.int().min(1)

export type ListPolicyGenerationsRequestMaxResultsInteger = z.infer<
  typeof ListPolicyGenerationsRequestMaxResultsIntegerSchema
>

export const ListPolicyGenerationsRequestSchema = z.object({})

export type ListPolicyGenerationsRequest = z.infer<typeof ListPolicyGenerationsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ description: 'Retrieves a list of tags applied to the specified resource.' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const LocaleSchema = z.enum([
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

export type Locale = z.infer<typeof LocaleSchema>

export const PolicyDocumentSchema = z.string()

export type PolicyDocument = z.infer<typeof PolicyDocumentSchema>

export const PolicyGenerationDetailsSchema = z
  .object({
    principalArn: z.intersection(
      PrincipalArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the IAM entity (user or role) for which you are generating a policy.',
        }),
    ),
  })
  .meta({
    description: 'Contains the ARN details about the IAM entity for which the policy is generated.',
  })

export type PolicyGenerationDetails = z.infer<typeof PolicyGenerationDetailsSchema>

export const PolicyNameSchema = z.string()

export type PolicyName = z.infer<typeof PolicyNameSchema>

export const PolicyTypeSchema = z.enum([
  'IDENTITY_POLICY',
  'RESOURCE_POLICY',
  'SERVICE_CONTROL_POLICY',
])

export type PolicyType = z.infer<typeof PolicyTypeSchema>

export const RdsDbClusterSnapshotAttributeNameSchema = z.string()

export type RdsDbClusterSnapshotAttributeName = z.infer<
  typeof RdsDbClusterSnapshotAttributeNameSchema
>

export const RdsDbSnapshotAttributeNameSchema = z.string()

export type RdsDbSnapshotAttributeName = z.infer<typeof RdsDbSnapshotAttributeNameSchema>

export const StartPolicyGenerationRequestSchema = z.object({
  policyGenerationDetails: z.intersection(
    PolicyGenerationDetailsSchema,
    z
      .any()
      .meta({
        description:
          'Contains the ARN of the IAM entity (user or role) for which you are generating a policy.',
      }),
  ),
  cloudTrailDetails: z
    .intersection(
      CloudTrailDetailsSchema,
      z
        .any()
        .meta({
          description:
            'A <code>CloudTrailDetails</code> object that contains details about a <code>Trail</code> that you want to analyze to generate policies.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p>',
        }),
    )
    .exactOptional(),
})

export type StartPolicyGenerationRequest = z.infer<typeof StartPolicyGenerationRequestSchema>

export const StartResourceScanRequestSchema = z
  .object({
    analyzerArn: z.intersection(
      AnalyzerArnSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
        }),
    ),
    resourceArn: z.intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The ARN of the resource to scan.' }),
    ),
    resourceOwnerAccount: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Starts a scan of the policies applied to the specified resource.' })

export type StartResourceScanRequest = z.infer<typeof StartResourceScanRequestSchema>

export const TagKeysSchema = z.array(StringSchema)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(
      TagsMapSchema,
      z.any().meta({ description: 'The tags to add to the resource.' }),
    ),
  })
  .meta({ description: 'Adds a tag to the specified resource.' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z
  .object({})
  .meta({ description: 'Removes a tag from the specified resource.' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateArchiveRuleRequestSchema = z
  .object({
    filter: z.intersection(
      FilterCriteriaMapSchema,
      z
        .any()
        .meta({
          description:
            'A filter to match for the rules to update. Only rules that match the filter are updated.',
        }),
    ),
    clientToken: z
      .intersection(StringSchema, z.any().meta({ description: 'A client token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Updates the specified archive rule.' })

export type UpdateArchiveRuleRequest = z.infer<typeof UpdateArchiveRuleRequestSchema>

export const UpdateFindingsRequestSchema = z
  .object({
    analyzerArn: z.intersection(
      AnalyzerArnSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
        }),
    ),
    status: z.intersection(
      FindingStatusUpdateSchema,
      z
        .any()
        .meta({
          description:
            'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
        }),
    ),
    ids: z
      .intersection(
        FindingIdListSchema,
        z.any().meta({ description: 'The IDs of the findings to update.' }),
      )
      .exactOptional(),
    resourceArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The ARN of the resource identified in the finding.' }),
      )
      .exactOptional(),
    clientToken: z
      .intersection(StringSchema, z.any().meta({ description: 'A client token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Updates findings with the new values provided in the request.' })

export type UpdateFindingsRequest = z.infer<typeof UpdateFindingsRequestSchema>

export const ValidatePolicyResourceTypeSchema = z.enum([
  'AWS::S3::Bucket',
  'AWS::S3::AccessPoint',
  'AWS::S3::MultiRegionAccessPoint',
  'AWS::S3ObjectLambda::AccessPoint',
  'AWS::IAM::AssumeRolePolicyDocument',
])

export type ValidatePolicyResourceType = z.infer<typeof ValidatePolicyResourceTypeSchema>

export const ValidatePolicyRequestSchema = z.object({
  locale: z
    .intersection(
      LocaleSchema,
      z.any().meta({ description: 'The locale to use for localizing the findings.' }),
    )
    .exactOptional(),
  policyDocument: z.intersection(
    PolicyDocumentSchema,
    z.any().meta({ description: 'The JSON policy document to use as the content for the policy.' }),
  ),
  policyType: z.intersection(
    PolicyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of policy to validate. Identity policies grant permissions to IAM principals. Identity policies include managed and inline policies for IAM roles, users, and groups. They also include service-control policies (SCPs) that are attached to an Amazon Web Services organization, organizational unit (OU), or an account.</p> <p>Resource policies grant permissions on Amazon Web Services resources. Resource policies include trust policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic input such as identity policy or resource policy or a specific input such as managed policy or Amazon S3 bucket policy. </p>',
      }),
  ),
  validatePolicyResourceType: z
    .intersection(
      ValidatePolicyResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of resource to attach to your resource policy. Specify a value for the policy validation resource type only if the policy type is <code>RESOURCE_POLICY</code>. For example, to validate a resource policy to attach to an Amazon S3 bucket, you can choose <code>AWS::S3::Bucket</code> for the policy validation resource type.</p> <p>For resource types not supported as valid values, IAM Access Analyzer runs policy checks that apply to all resource policies. For example, to validate a resource policy to attach to a KMS key, do not specify a value for the policy validation resource type and IAM Access Analyzer will run policy checks that apply to all resource policies.</p>',
        }),
    )
    .exactOptional(),
})

export type ValidatePolicyRequest = z.infer<typeof ValidatePolicyRequestSchema>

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

export const putArchiveRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    analyzerArn: z
      .string()
      .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
      .meta({ description: 'The Amazon resource name (ARN) of the analyzer.' }),
    ruleName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the rule to apply.' }),
    clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
  }),
})

export const getPolicyGenerationJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  query: z.object({
    includeResourcePlaceholders: z.stringbool().exactOptional(),
    includeServiceLevelTemplate: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetGeneratedPolicyResponseSchema,
})

export const putPolicyGenerationJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelPolicyGenerationResponseSchema,
})

export const getPolicyGenerationHandler = defineHandler({
  query: z.object({
    principalArn: z
      .string()
      .regex(/arn:[^:]*:iam::[^:]*:(role|user)\/.{1,576}/)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPolicyGenerationsResponseSchema,
})

export const putPolicyGenerationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    policyGenerationDetails: z
      .object({
        principalArn: z
          .intersection(
            PrincipalArnSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the IAM entity (user or role) for which you are generating a policy.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains the ARN details about the IAM entity for which the policy is generated.',
      }),
    cloudTrailDetails: z
      .object({
        trails: z
          .intersection(
            TrailListSchema,
            z
              .any()
              .meta({
                description: 'A <code>Trail</code> object that contains settings for a trail.',
              }),
          )
          .exactOptional(),
        accessRole: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and service last accessed information.',
              }),
          )
          .exactOptional(),
        startTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
              }),
          )
          .exactOptional(),
        endTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Contains information about CloudTrail access.' })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p>',
      })
      .exactOptional(),
  }),
  response: StartPolicyGenerationResponseSchema,
})

export const postPolicyValidationHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    locale: z
      .enum(['DE', 'EN', 'ES', 'FR', 'IT', 'JA', 'KO', 'PT_BR', 'ZH_CN', 'ZH_TW'])
      .meta({ description: 'The locale to use for localizing the findings.' })
      .exactOptional(),
    policyDocument: z
      .string()
      .meta({ description: 'The JSON policy document to use as the content for the policy.' }),
    policyType: z
      .enum(['IDENTITY_POLICY', 'RESOURCE_POLICY', 'SERVICE_CONTROL_POLICY'])
      .meta({
        description:
          '<p>The type of policy to validate. Identity policies grant permissions to IAM principals. Identity policies include managed and inline policies for IAM roles, users, and groups. They also include service-control policies (SCPs) that are attached to an Amazon Web Services organization, organizational unit (OU), or an account.</p> <p>Resource policies grant permissions on Amazon Web Services resources. Resource policies include trust policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic input such as identity policy or resource policy or a specific input such as managed policy or Amazon S3 bucket policy. </p>',
      }),
    validatePolicyResourceType: z
      .enum([
        'AWS::S3::Bucket',
        'AWS::S3::AccessPoint',
        'AWS::S3::MultiRegionAccessPoint',
        'AWS::S3ObjectLambda::AccessPoint',
        'AWS::IAM::AssumeRolePolicyDocument',
      ])
      .meta({
        description:
          '<p>The type of resource to attach to your resource policy. Specify a value for the policy validation resource type only if the policy type is <code>RESOURCE_POLICY</code>. For example, to validate a resource policy to attach to an Amazon S3 bucket, you can choose <code>AWS::S3::Bucket</code> for the policy validation resource type.</p> <p>For resource types not supported as valid values, IAM Access Analyzer runs policy checks that apply to all resource policies. For example, to validate a resource policy to attach to a KMS key, do not specify a value for the policy validation resource type and IAM Access Analyzer will run policy checks that apply to all resource policies.</p>',
      })
      .exactOptional(),
  }),
  response: ValidatePolicyResponseSchema,
})

export const putAccessPreviewHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    analyzerArn: z
      .string()
      .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
      }),
    configurations: z
      .record(z.string(), ConfigurationSchema)
      .meta({
        description:
          'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
      }),
    clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
  }),
  response: CreateAccessPreviewResponseSchema,
})

export const getAccessPreviewAccessPreviewIdAnalyzerArnHandler = defineHandler({
  param: z.object({
    accessPreviewId: z
      .string()
      .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
  }),
  query: z.object({
    analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAccessPreviewResponseSchema,
})

export const postAccessPreviewAccessPreviewIdHandler = defineHandler({
  param: z.object({
    accessPreviewId: z
      .string()
      .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
  }),
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    analyzerArn: z
      .string()
      .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
      }),
    filter: z
      .record(z.string(), CriterionSchema)
      .meta({ description: 'Criteria to filter the returned findings.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'A token used for pagination of results returned.' })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({ description: 'The maximum number of results to return in the response.' })
      .exactOptional(),
  }),
  response: ListAccessPreviewFindingsResponseSchema,
})

export const getAnalyzerHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    type: z.enum(['ACCOUNT', 'ORGANIZATION']).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAnalyzersResponseSchema,
})

export const putAnalyzerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    analyzerName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the analyzer to create.' }),
    type: z
      .enum(['ACCOUNT', 'ORGANIZATION'])
      .meta({
        description:
          'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
      }),
    archiveRules: z
      .array(InlineArchiveRuleSchema)
      .meta({
        description:
          'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'The tags to apply to the analyzer.' })
      .exactOptional(),
    clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
  }),
  response: CreateAnalyzerResponseSchema,
})

export const getAnalyzerAnalyzerNameArchiveRuleHandler = defineHandler({
  param: z.object({
    analyzerName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListArchiveRulesResponseSchema,
})

export const putAnalyzerAnalyzerNameArchiveRuleHandler = defineHandler({
  param: z.object({
    analyzerName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ruleName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the rule to create.' }),
    filter: z
      .record(z.string(), CriterionSchema)
      .meta({ description: 'The criteria for the rule.' }),
    clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
  }),
})

export const getAnalyzerAnalyzerNameHandler = defineHandler({
  param: z.object({
    analyzerName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAnalyzerResponseSchema,
})

export const deleteAnalyzerAnalyzerNameHandler = defineHandler({
  param: z.object({
    analyzerName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255),
  }),
  query: z.object({ clientToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAnalyzerAnalyzerNameArchiveRuleRuleNameHandler = defineHandler({
  param: z.object({
    analyzerName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255),
    ruleName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetArchiveRuleResponseSchema,
})

export const putAnalyzerAnalyzerNameArchiveRuleRuleNameHandler = defineHandler({
  param: z.object({
    analyzerName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255),
    ruleName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    filter: z
      .record(z.string(), CriterionSchema)
      .meta({
        description:
          'A filter to match for the rules to update. Only rules that match the filter are updated.',
      }),
    clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
  }),
})

export const deleteAnalyzerAnalyzerNameArchiveRuleRuleNameHandler = defineHandler({
  param: z.object({
    analyzerName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255),
    ruleName: z
      .string()
      .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
      .min(1)
      .max(255),
  }),
  query: z.object({ clientToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAnalyzedResourceAnalyzerArnResourceArnHandler = defineHandler({
  query: z.object({
    analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
    resourceArn: z.string().regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAnalyzedResourceResponseSchema,
})

export const getFindingIdAnalyzerArnHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetFindingResponseSchema,
})

export const putFindingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    analyzerArn: z
      .string()
      .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
      }),
    status: z
      .enum(['ACTIVE', 'ARCHIVED'])
      .meta({
        description:
          'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
      }),
    ids: z
      .array(FindingIdSchema)
      .meta({ description: 'The IDs of the findings to update.' })
      .exactOptional(),
    resourceArn: z
      .string()
      .regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
      .meta({ description: 'The ARN of the resource identified in the finding.' })
      .exactOptional(),
    clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
  }),
})

export const postFindingHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    analyzerArn: z
      .string()
      .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
      }),
    filter: z
      .record(z.string(), CriterionSchema)
      .meta({ description: 'A filter to match for the findings to return.' })
      .exactOptional(),
    sort: z
      .object({
        attributeName: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The name of the attribute to sort on.' }),
          )
          .exactOptional(),
        orderBy: z
          .intersection(
            OrderBySchema,
            z.any().meta({ description: 'The sort order, ascending or descending.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The criteria used to sort.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'A token used for pagination of results returned.' })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({ description: 'The maximum number of results to return in the response.' })
      .exactOptional(),
  }),
  response: ListFindingsResponseSchema,
})

export const getAccessPreviewAnalyzerArnHandler = defineHandler({
  query: z.object({
    analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAccessPreviewsResponseSchema,
})

export const postAnalyzedResourceHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    analyzerArn: z
      .string()
      .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
      }),
    resourceType: z
      .enum([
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
      .meta({ description: 'The type of resource.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'A token used for pagination of results returned.' })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({ description: 'The maximum number of results to return in the response.' })
      .exactOptional(),
  }),
  response: ListAnalyzedResourcesResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'The tags to add to the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})

export const postResourceScanHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    analyzerArn: z
      .string()
      .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
      }),
    resourceArn: z
      .string()
      .regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
      .meta({ description: 'The ARN of the resource to scan.' }),
    resourceOwnerAccount: z
      .string()
      .meta({
        description:
          'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
      })
      .exactOptional(),
  }),
})
