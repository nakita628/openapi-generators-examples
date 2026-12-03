import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const CancelPolicyGenerationResponseSchema = Type.Object(
  {},
  { ref: 'CancelPolicyGenerationResponse' },
)

export type CancelPolicyGenerationResponse = Static<typeof CancelPolicyGenerationResponseSchema>

export const AccessPreviewIdSchema = Type.String({
  ref: 'AccessPreviewId',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export type AccessPreviewId = Static<typeof AccessPreviewIdSchema>

export const CreateAccessPreviewResponseSchema = Type.Object(
  {
    id: Type.Intersect([
      AccessPreviewIdSchema,
      Type.Any({ description: 'The unique ID for the access preview.' }),
    ]),
  },
  { ref: 'CreateAccessPreviewResponse' },
)

export type CreateAccessPreviewResponse = Static<typeof CreateAccessPreviewResponseSchema>

export const EbsUserIdSchema = Type.String({ ref: 'EbsUserId' })

export type EbsUserId = Static<typeof EbsUserIdSchema>

export const EbsUserIdListSchema = Type.Array(EbsUserIdSchema, { ref: 'EbsUserIdList' })

export type EbsUserIdList = Static<typeof EbsUserIdListSchema>

export const EbsGroupSchema = Type.String({ ref: 'EbsGroup' })

export type EbsGroup = Static<typeof EbsGroupSchema>

export const EbsGroupListSchema = Type.Array(EbsGroupSchema, { ref: 'EbsGroupList' })

export type EbsGroupList = Static<typeof EbsGroupListSchema>

export const EbsSnapshotDataEncryptionKeyIdSchema = Type.String({
  ref: 'EbsSnapshotDataEncryptionKeyId',
})

export type EbsSnapshotDataEncryptionKeyId = Static<typeof EbsSnapshotDataEncryptionKeyIdSchema>

export const EbsSnapshotConfigurationSchema = Type.Object(
  {
    userIds: Type.Optional(
      Type.Intersect([
        EbsUserIdListSchema,
        Type.Any({
          description:
            '<p>The IDs of the Amazon Web Services accounts that have access to the Amazon EBS volume snapshot.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>userIds</code>, then the access preview uses the existing shared <code>userIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>userIds</code>, then the access preview considers the snapshot without any <code>userIds</code>.</p> </li> <li> <p>To propose deletion of existing shared <code>accountIds</code>, you can specify an empty list for <code>userIds</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    groups: Type.Optional(
      Type.Intersect([
        EbsGroupListSchema,
        Type.Any({
          description:
            '<p>The groups that have access to the Amazon EBS volume snapshot. If the value <code>all</code> is specified, then the Amazon EBS volume snapshot is public.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>groups</code>, then the access preview uses the existing shared <code>groups</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>groups</code>, then the access preview considers the snapshot without any <code>groups</code>.</p> </li> <li> <p>To propose deletion of existing shared <code>groups</code>, you can specify an empty list for <code>groups</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        EbsSnapshotDataEncryptionKeyIdSchema,
        Type.Any({
          description:
            '<p>The KMS key identifier for an encrypted Amazon EBS volume snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon EBS volume snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the <code>kmsKeyId</code>, the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'EbsSnapshotConfiguration',
    description:
      'The proposed access control configuration for an Amazon EBS volume snapshot. You can propose a configuration for a new Amazon EBS volume snapshot or an Amazon EBS volume snapshot that you own by specifying the user IDs, groups, and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifySnapshotAttribute.html">ModifySnapshotAttribute</a>.',
  },
)

export type EbsSnapshotConfiguration = Static<typeof EbsSnapshotConfigurationSchema>

export const EcrRepositoryPolicySchema = Type.String({ ref: 'EcrRepositoryPolicy' })

export type EcrRepositoryPolicy = Static<typeof EcrRepositoryPolicySchema>

export const EcrRepositoryConfigurationSchema = Type.Object(
  {
    repositoryPolicy: Type.Optional(
      Type.Intersect([
        EcrRepositoryPolicySchema,
        Type.Any({
          description:
            'The JSON repository policy text to apply to the Amazon ECR repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Private repository policy examples</a> in the <i>Amazon ECR User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EcrRepositoryConfiguration',
    description:
      '<p>The proposed access control configuration for an Amazon ECR repository. You can propose a configuration for a new Amazon ECR repository or an existing Amazon ECR repository that you own by specifying the Amazon ECR policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_Repository.html">Repository</a>.</p> <ul> <li> <p>If the configuration is for an existing Amazon ECR repository and you do not specify the Amazon ECR policy, then the access preview uses the existing Amazon ECR policy for the repository.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon ECR repository without a policy.</p> </li> <li> <p>To propose deletion of an existing Amazon ECR repository policy, you can specify an empty string for the Amazon ECR policy.</p> </li> </ul>',
  },
)

export type EcrRepositoryConfiguration = Static<typeof EcrRepositoryConfigurationSchema>

export const IamTrustPolicySchema = Type.String({ ref: 'IamTrustPolicy' })

export type IamTrustPolicy = Static<typeof IamTrustPolicySchema>

export const IamRoleConfigurationSchema = Type.Object(
  {
    trustPolicy: Type.Optional(
      Type.Intersect([
        IamTrustPolicySchema,
        Type.Any({ description: 'The proposed trust policy for the IAM role.' }),
      ]),
    ),
  },
  {
    ref: 'IamRoleConfiguration',
    description:
      'The proposed access control configuration for an IAM role. You can propose a configuration for a new IAM role or an existing IAM role that you own by specifying the trust policy. If the configuration is for a new IAM role, you must specify the trust policy. If the configuration is for an existing IAM role that you own and you do not propose the trust policy, the access preview uses the existing trust policy for the role. The proposed trust policy cannot be an empty string. For more information about role trust policy limits, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a>.',
  },
)

export type IamRoleConfiguration = Static<typeof IamRoleConfigurationSchema>

export const EfsFileSystemPolicySchema = Type.String({ ref: 'EfsFileSystemPolicy' })

export type EfsFileSystemPolicy = Static<typeof EfsFileSystemPolicySchema>

export const EfsFileSystemConfigurationSchema = Type.Object(
  {
    fileSystemPolicy: Type.Optional(
      Type.Intersect([
        EfsFileSystemPolicySchema,
        Type.Any({
          description:
            'The JSON policy definition to apply to the Amazon EFS file system. For more information on the elements that make up a file system policy, see <a href="https://docs.aws.amazon.com/efs/latest/ug/access-control-overview.html#access-control-manage-access-intro-resource-policies">Amazon EFS Resource-based policies</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EfsFileSystemConfiguration',
    description:
      '<p>The proposed access control configuration for an Amazon EFS file system. You can propose a configuration for a new Amazon EFS file system or an existing Amazon EFS file system that you own by specifying the Amazon EFS policy. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/using-fs.html">Using file systems in Amazon EFS</a>.</p> <ul> <li> <p>If the configuration is for an existing Amazon EFS file system and you do not specify the Amazon EFS policy, then the access preview uses the existing Amazon EFS policy for the file system.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon EFS file system without a policy.</p> </li> <li> <p>To propose deletion of an existing Amazon EFS file system policy, you can specify an empty string for the Amazon EFS policy.</p> </li> </ul>',
  },
)

export type EfsFileSystemConfiguration = Static<typeof EfsFileSystemConfigurationSchema>

export const KmsKeyPolicySchema = Type.String({ ref: 'KmsKeyPolicy' })

export type KmsKeyPolicy = Static<typeof KmsKeyPolicySchema>

export const KmsKeyPoliciesMapSchema = Type.Record(Type.String(), KmsKeyPolicySchema, {
  ref: 'KmsKeyPoliciesMap',
})

export type KmsKeyPoliciesMap = Static<typeof KmsKeyPoliciesMapSchema>

export const KmsGrantOperationSchema = Type.Union(
  [
    Type.Literal('CreateGrant'),
    Type.Literal('Decrypt'),
    Type.Literal('DescribeKey'),
    Type.Literal('Encrypt'),
    Type.Literal('GenerateDataKey'),
    Type.Literal('GenerateDataKeyPair'),
    Type.Literal('GenerateDataKeyPairWithoutPlaintext'),
    Type.Literal('GenerateDataKeyWithoutPlaintext'),
    Type.Literal('GetPublicKey'),
    Type.Literal('ReEncryptFrom'),
    Type.Literal('ReEncryptTo'),
    Type.Literal('RetireGrant'),
    Type.Literal('Sign'),
    Type.Literal('Verify'),
  ],
  { ref: 'KmsGrantOperation' },
)

export type KmsGrantOperation = Static<typeof KmsGrantOperationSchema>

export const KmsGrantOperationsListSchema = Type.Array(KmsGrantOperationSchema, {
  ref: 'KmsGrantOperationsList',
})

export type KmsGrantOperationsList = Static<typeof KmsGrantOperationsListSchema>

export const GranteePrincipalSchema = Type.String({ ref: 'GranteePrincipal' })

export type GranteePrincipal = Static<typeof GranteePrincipalSchema>

export const RetiringPrincipalSchema = Type.String({ ref: 'RetiringPrincipal' })

export type RetiringPrincipal = Static<typeof RetiringPrincipalSchema>

export const KmsConstraintsValueSchema = Type.String({ ref: 'KmsConstraintsValue' })

export type KmsConstraintsValue = Static<typeof KmsConstraintsValueSchema>

export const KmsConstraintsMapSchema = Type.Record(Type.String(), KmsConstraintsValueSchema, {
  ref: 'KmsConstraintsMap',
})

export type KmsConstraintsMap = Static<typeof KmsConstraintsMapSchema>

export const KmsGrantConstraintsSchema = Type.Object(
  {
    encryptionContextEquals: Type.Optional(
      Type.Intersect([
        KmsConstraintsMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that must match the encryption context in the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operation</a> request. The grant allows the operation only when the encryption context in the request is the same as the encryption context specified in this constraint.',
        }),
      ]),
    ),
    encryptionContextSubset: Type.Optional(
      Type.Intersect([
        KmsConstraintsMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that must be included in the encryption context of the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operation</a> request. The grant allows the cryptographic operation only when the encryption context in the request includes the key-value pairs specified in this constraint, although it can include additional key-value pairs.',
        }),
      ]),
    ),
  },
  {
    ref: 'KmsGrantConstraints',
    description:
      'Use this structure to propose allowing <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a> in the grant only when the operation request includes the specified <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">encryption context</a>. You can specify only one type of encryption context. An empty map is treated as not specified. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_GrantConstraints.html">GrantConstraints</a>.',
  },
)

export type KmsGrantConstraints = Static<typeof KmsGrantConstraintsSchema>

export const IssuingAccountSchema = Type.String({ ref: 'IssuingAccount' })

export type IssuingAccount = Static<typeof IssuingAccountSchema>

export const KmsGrantConfigurationSchema = Type.Object(
  {
    operations: Type.Intersect([
      KmsGrantOperationsListSchema,
      Type.Any({ description: 'A list of operations that the grant permits.' }),
    ]),
    granteePrincipal: Type.Intersect([
      GranteePrincipalSchema,
      Type.Any({
        description:
          'The principal that is given permission to perform the operations that the grant permits.',
      }),
    ]),
    retiringPrincipal: Type.Optional(
      Type.Intersect([
        RetiringPrincipalSchema,
        Type.Any({
          description:
            'The principal that is given permission to retire the grant by using <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_RetireGrant.html">RetireGrant</a> operation.',
        }),
      ]),
    ),
    constraints: Type.Optional(
      Type.Intersect([
        KmsGrantConstraintsSchema,
        Type.Any({
          description:
            'Use this structure to propose allowing <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a> in the grant only when the operation request includes the specified <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">encryption context</a>.',
        }),
      ]),
    ),
    issuingAccount: Type.Intersect([
      IssuingAccountSchema,
      Type.Any({
        description:
          ' The Amazon Web Services account under which the grant was issued. The account is used to propose KMS grants issued by accounts other than the owner of the key.',
      }),
    ]),
  },
  {
    ref: 'KmsGrantConfiguration',
    description:
      'A proposed grant configuration for a KMS key. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateGrant.html">CreateGrant</a>.',
  },
)

export type KmsGrantConfiguration = Static<typeof KmsGrantConfigurationSchema>

export const KmsGrantConfigurationsListSchema = Type.Array(KmsGrantConfigurationSchema, {
  ref: 'KmsGrantConfigurationsList',
})

export type KmsGrantConfigurationsList = Static<typeof KmsGrantConfigurationsListSchema>

export const KmsKeyConfigurationSchema = Type.Object(
  {
    keyPolicies: Type.Optional(
      Type.Intersect([
        KmsKeyPoliciesMapSchema,
        Type.Any({
          description:
            'Resource policy configuration for the KMS key. The only valid value for the name of the key policy is <code>default</code>. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html#key-policy-default">Default key policy</a>.',
        }),
      ]),
    ),
    grants: Type.Optional(
      Type.Intersect([
        KmsGrantConfigurationsListSchema,
        Type.Any({
          description:
            'A list of proposed grant configurations for the KMS key. If the proposed grant configuration is for an existing key, the access preview uses the proposed list of grant configurations in place of the existing grants. Otherwise, the access preview uses the existing grants for the key.',
        }),
      ]),
    ),
  },
  {
    ref: 'KmsKeyConfiguration',
    description:
      '<p>Proposed access control configuration for a KMS key. You can propose a configuration for a new KMS key or an existing KMS key that you own by specifying the key policy and KMS grant configuration. If the configuration is for an existing key and you do not specify the key policy, the access preview uses the existing policy for the key. If the access preview is for a new resource and you do not specify the key policy, then the access preview uses the default key policy. The proposed key policy cannot be an empty string. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html#key-policy-default">Default key policy</a>. For more information about key policy limits, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/resource-limits.html">Resource quotas</a>.</p> <p/>',
  },
)

export type KmsKeyConfiguration = Static<typeof KmsKeyConfigurationSchema>

export const RdsDbClusterSnapshotAccountIdSchema = Type.String({
  ref: 'RdsDbClusterSnapshotAccountId',
})

export type RdsDbClusterSnapshotAccountId = Static<typeof RdsDbClusterSnapshotAccountIdSchema>

export const RdsDbClusterSnapshotAccountIdsListSchema = Type.Array(
  RdsDbClusterSnapshotAccountIdSchema,
  { ref: 'RdsDbClusterSnapshotAccountIdsList' },
)

export type RdsDbClusterSnapshotAccountIdsList = Static<
  typeof RdsDbClusterSnapshotAccountIdsListSchema
>

export const RdsDbClusterSnapshotAttributeValueSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Intersect([
        RdsDbClusterSnapshotAccountIdsListSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services account IDs that have access to the manual Amazon RDS DB cluster snapshot. If the value <code>all</code> is specified, then the Amazon RDS DB cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB cluster snapshot and you do not specify the <code>accountIds</code> in <code>RdsDbClusterSnapshotAttributeValue</code>, then the access preview uses the existing shared <code>accountIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>accountIds</code> in <code>RdsDbClusterSnapshotAttributeValue</code>, then the access preview considers the snapshot without any attributes.</p> </li> <li> <p>To propose deletion of existing shared <code>accountIds</code>, you can specify an empty list for <code>accountIds</code> in the <code>RdsDbClusterSnapshotAttributeValue</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'RdsDbClusterSnapshotAttributeValue',
    description: 'The values for a manual Amazon RDS DB cluster snapshot attribute.',
  },
)

export type RdsDbClusterSnapshotAttributeValue = Static<
  typeof RdsDbClusterSnapshotAttributeValueSchema
>

export const RdsDbClusterSnapshotAttributesMapSchema = Type.Record(
  Type.String(),
  RdsDbClusterSnapshotAttributeValueSchema,
  { ref: 'RdsDbClusterSnapshotAttributesMap' },
)

export type RdsDbClusterSnapshotAttributesMap = Static<
  typeof RdsDbClusterSnapshotAttributesMapSchema
>

export const RdsDbClusterSnapshotKmsKeyIdSchema = Type.String({
  ref: 'RdsDbClusterSnapshotKmsKeyId',
})

export type RdsDbClusterSnapshotKmsKeyId = Static<typeof RdsDbClusterSnapshotKmsKeyIdSchema>

export const RdsDbClusterSnapshotConfigurationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        RdsDbClusterSnapshotAttributesMapSchema,
        Type.Any({
          description:
            'The names and values of manual DB cluster snapshot attributes. Manual DB cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB cluster snapshot. The only valid value for <code>AttributeName</code> for the attribute map is <code>restore</code> ',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        RdsDbClusterSnapshotKmsKeyIdSchema,
        Type.Any({
          description:
            '<p>The KMS key identifier for an encrypted Amazon RDS DB cluster snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB cluster snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>kmsKeyId</code>, then the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'RdsDbClusterSnapshotConfiguration',
    description:
      'The proposed access control configuration for an Amazon RDS DB cluster snapshot. You can propose a configuration for a new Amazon RDS DB cluster snapshot or an Amazon RDS DB cluster snapshot that you own by specifying the <code>RdsDbClusterSnapshotAttributeValue</code> and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ModifyDBClusterSnapshotAttribute.html">ModifyDBClusterSnapshotAttribute</a>.',
  },
)

export type RdsDbClusterSnapshotConfiguration = Static<
  typeof RdsDbClusterSnapshotConfigurationSchema
>

export const RdsDbSnapshotAccountIdSchema = Type.String({ ref: 'RdsDbSnapshotAccountId' })

export type RdsDbSnapshotAccountId = Static<typeof RdsDbSnapshotAccountIdSchema>

export const RdsDbSnapshotAccountIdsListSchema = Type.Array(RdsDbSnapshotAccountIdSchema, {
  ref: 'RdsDbSnapshotAccountIdsList',
})

export type RdsDbSnapshotAccountIdsList = Static<typeof RdsDbSnapshotAccountIdsListSchema>

export const RdsDbSnapshotAttributeValueSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Intersect([
        RdsDbSnapshotAccountIdsListSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services account IDs that have access to the manual Amazon RDS DB snapshot. If the value <code>all</code> is specified, then the Amazon RDS DB snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB snapshot and you do not specify the <code>accountIds</code> in <code>RdsDbSnapshotAttributeValue</code>, then the access preview uses the existing shared <code>accountIds</code> for the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>accountIds</code> in <code>RdsDbSnapshotAttributeValue</code>, then the access preview considers the snapshot without any attributes.</p> </li> <li> <p>To propose deletion of an existing shared <code>accountIds</code>, you can specify an empty list for <code>accountIds</code> in the <code>RdsDbSnapshotAttributeValue</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'RdsDbSnapshotAttributeValue',
    description:
      'The name and values of a manual Amazon RDS DB snapshot attribute. Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot.',
  },
)

export type RdsDbSnapshotAttributeValue = Static<typeof RdsDbSnapshotAttributeValueSchema>

export const RdsDbSnapshotAttributesMapSchema = Type.Record(
  Type.String(),
  RdsDbSnapshotAttributeValueSchema,
  { ref: 'RdsDbSnapshotAttributesMap' },
)

export type RdsDbSnapshotAttributesMap = Static<typeof RdsDbSnapshotAttributesMapSchema>

export const RdsDbSnapshotKmsKeyIdSchema = Type.String({ ref: 'RdsDbSnapshotKmsKeyId' })

export type RdsDbSnapshotKmsKeyId = Static<typeof RdsDbSnapshotKmsKeyIdSchema>

export const RdsDbSnapshotConfigurationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        RdsDbSnapshotAttributesMapSchema,
        Type.Any({
          description:
            'The names and values of manual DB snapshot attributes. Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot. The only valid value for <code>attributeName</code> for the attribute map is restore.',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        RdsDbSnapshotKmsKeyIdSchema,
        Type.Any({
          description:
            '<p>The KMS key identifier for an encrypted Amazon RDS DB snapshot. The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <ul> <li> <p>If the configuration is for an existing Amazon RDS DB snapshot and you do not specify the <code>kmsKeyId</code>, or you specify an empty string, then the access preview uses the existing <code>kmsKeyId</code> of the snapshot.</p> </li> <li> <p>If the access preview is for a new resource and you do not specify the specify the <code>kmsKeyId</code>, then the access preview considers the snapshot as unencrypted.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'RdsDbSnapshotConfiguration',
    description:
      'The proposed access control configuration for an Amazon RDS DB snapshot. You can propose a configuration for a new Amazon RDS DB snapshot or an Amazon RDS DB snapshot that you own by specifying the <code>RdsDbSnapshotAttributeValue</code> and optional KMS encryption key. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ModifyDBSnapshotAttribute.html">ModifyDBSnapshotAttribute</a>.',
  },
)

export type RdsDbSnapshotConfiguration = Static<typeof RdsDbSnapshotConfigurationSchema>

export const SecretsManagerSecretKmsIdSchema = Type.String({ ref: 'SecretsManagerSecretKmsId' })

export type SecretsManagerSecretKmsId = Static<typeof SecretsManagerSecretKmsIdSchema>

export const SecretsManagerSecretPolicySchema = Type.String({ ref: 'SecretsManagerSecretPolicy' })

export type SecretsManagerSecretPolicy = Static<typeof SecretsManagerSecretPolicySchema>

export const SecretsManagerSecretConfigurationSchema = Type.Object(
  {
    kmsKeyId: Type.Optional(
      Type.Intersect([
        SecretsManagerSecretKmsIdSchema,
        Type.Any({ description: 'The proposed ARN, key ID, or alias of the KMS key.' }),
      ]),
    ),
    secretPolicy: Type.Optional(
      Type.Intersect([
        SecretsManagerSecretPolicySchema,
        Type.Any({
          description: 'The proposed resource policy defining who can access or manage the secret.',
        }),
      ]),
    ),
  },
  {
    ref: 'SecretsManagerSecretConfiguration',
    description:
      '<p>The configuration for a Secrets Manager secret. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_CreateSecret.html">CreateSecret</a>.</p> <p>You can propose a configuration for a new secret or an existing secret that you own by specifying the secret policy and optional KMS encryption key. If the configuration is for an existing secret and you do not specify the secret policy, the access preview uses the existing policy for the secret. If the access preview is for a new resource and you do not specify the policy, the access preview assumes a secret without a policy. To propose deletion of an existing policy, you can specify an empty string. If the proposed configuration is for a new secret and you do not specify the KMS key ID, the access preview uses the Amazon Web Services managed key <code>aws/secretsmanager</code>. If you specify an empty string for the KMS key ID, the access preview uses the Amazon Web Services managed key of the Amazon Web Services account. For more information about secret policy limits, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_limits.html">Quotas for Secrets Manager.</a>.</p>',
  },
)

export type SecretsManagerSecretConfiguration = Static<
  typeof SecretsManagerSecretConfigurationSchema
>

export const S3BucketPolicySchema = Type.String({ ref: 'S3BucketPolicy' })

export type S3BucketPolicy = Static<typeof S3BucketPolicySchema>

export const AclPermissionSchema = Type.Union(
  [
    Type.Literal('READ'),
    Type.Literal('WRITE'),
    Type.Literal('READ_ACP'),
    Type.Literal('WRITE_ACP'),
    Type.Literal('FULL_CONTROL'),
  ],
  { ref: 'AclPermission' },
)

export type AclPermission = Static<typeof AclPermissionSchema>

export const AclCanonicalIdSchema = Type.String({ ref: 'AclCanonicalId' })

export type AclCanonicalId = Static<typeof AclCanonicalIdSchema>

export const AclUriSchema = Type.String({ ref: 'AclUri' })

export type AclUri = Static<typeof AclUriSchema>

export const AclGranteeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        AclCanonicalIdSchema,
        Type.Any({
          description:
            'The value specified is the canonical user ID of an Amazon Web Services account.',
        }),
      ]),
    ),
    uri: Type.Optional(
      Type.Intersect([
        AclUriSchema,
        Type.Any({ description: 'Used for granting permissions to a predefined group.' }),
      ]),
    ),
  },
  {
    ref: 'AclGrantee',
    description:
      'You specify each grantee as a type-value pair using one of these types. You can specify only one type of grantee. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketAcl.html">PutBucketAcl</a>.',
  },
)

export type AclGrantee = Static<typeof AclGranteeSchema>

export const S3BucketAclGrantConfigurationSchema = Type.Object(
  {
    permission: Type.Intersect([
      AclPermissionSchema,
      Type.Any({ description: 'The permissions being granted.' }),
    ]),
    grantee: Type.Intersect([
      AclGranteeSchema,
      Type.Any({ description: 'The grantee to whom you’re assigning access rights.' }),
    ]),
  },
  {
    ref: 'S3BucketAclGrantConfiguration',
    description:
      'A proposed access control list grant configuration for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#setting-acls">How to Specify an ACL</a>.',
  },
)

export type S3BucketAclGrantConfiguration = Static<typeof S3BucketAclGrantConfigurationSchema>

export const S3BucketAclGrantConfigurationsListSchema = Type.Array(
  S3BucketAclGrantConfigurationSchema,
  { ref: 'S3BucketAclGrantConfigurationsList' },
)

export type S3BucketAclGrantConfigurationsList = Static<
  typeof S3BucketAclGrantConfigurationsListSchema
>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const S3PublicAccessBlockConfigurationSchema = Type.Object(
  {
    ignorePublicAcls: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          ' Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this bucket. ',
      }),
    ]),
    restrictPublicBuckets: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          ' Specifies whether Amazon S3 should restrict public bucket policies for this bucket. ',
      }),
    ]),
  },
  {
    ref: 'S3PublicAccessBlockConfiguration',
    description:
      'The <code>PublicAccessBlock</code> configuration to apply to this Amazon S3 bucket. If the proposed configuration is for an existing Amazon S3 bucket and the configuration is not specified, the access preview uses the existing setting. If the proposed configuration is for a new bucket and the configuration is not specified, the access preview uses <code>false</code>. If the proposed configuration is for a new access point or multi-region access point and the access point BPA configuration is not specified, the access preview uses <code>true</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-publicaccessblockconfiguration.html">PublicAccessBlockConfiguration</a>. ',
  },
)

export type S3PublicAccessBlockConfiguration = Static<typeof S3PublicAccessBlockConfigurationSchema>

export const AccessPointPolicySchema = Type.String({ ref: 'AccessPointPolicy' })

export type AccessPointPolicy = Static<typeof AccessPointPolicySchema>

export const VpcIdSchema = Type.String({
  ref: 'VpcId',
  pattern: 'vpc-([0-9a-f]){8}(([0-9a-f]){9})?',
})

export type VpcId = Static<typeof VpcIdSchema>

export const VpcConfigurationSchema = Type.Object(
  {
    vpcId: Type.Intersect([
      VpcIdSchema,
      Type.Any({
        description:
          ' If this field is specified, this access point will only allow connections from the specified VPC ID. ',
      }),
    ]),
  },
  {
    ref: 'VpcConfiguration',
    description:
      'The proposed virtual private cloud (VPC) configuration for the Amazon S3 access point. VPC configuration does not apply to multi-region access points. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_VpcConfiguration.html">VpcConfiguration</a>. ',
  },
)

export type VpcConfiguration = Static<typeof VpcConfigurationSchema>

export const InternetConfigurationSchema = Type.Object(
  {},
  {
    ref: 'InternetConfiguration',
    description:
      'This configuration sets the network origin for the Amazon S3 access point or multi-region access point to <code>Internet</code>.',
  },
)

export type InternetConfiguration = Static<typeof InternetConfigurationSchema>

export const NetworkOriginConfigurationSchema = Type.Object(
  {
    vpcConfiguration: Type.Optional(VpcConfigurationSchema),
    internetConfiguration: Type.Optional(
      Type.Intersect([
        InternetConfigurationSchema,
        Type.Any({
          description:
            'The configuration for the Amazon S3 access point or multi-region access point with an <code>Internet</code> origin.',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkOriginConfiguration',
    description:
      'The proposed <code>InternetConfiguration</code> or <code>VpcConfiguration</code> to apply to the Amazon S3 access point. <code>VpcConfiguration</code> does not apply to multi-region access points. You can make the access point accessible from the internet, or you can specify that all requests made through that access point must originate from a specific virtual private cloud (VPC). You can specify only one type of network configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/creating-access-points.html">Creating access points</a>.',
  },
)

export type NetworkOriginConfiguration = Static<typeof NetworkOriginConfigurationSchema>

export const S3AccessPointConfigurationSchema = Type.Object(
  {
    accessPointPolicy: Type.Optional(
      Type.Intersect([
        AccessPointPolicySchema,
        Type.Any({ description: 'The access point or multi-region access point policy.' }),
      ]),
    ),
    publicAccessBlock: Type.Optional(
      Type.Intersect([
        S3PublicAccessBlockConfigurationSchema,
        Type.Any({
          description:
            'The proposed <code>S3PublicAccessBlock</code> configuration to apply to this Amazon S3 access point or multi-region access point.',
        }),
      ]),
    ),
    networkOrigin: Type.Optional(
      Type.Intersect([
        NetworkOriginConfigurationSchema,
        Type.Any({
          description:
            'The proposed <code>Internet</code> and <code>VpcConfiguration</code> to apply to this Amazon S3 access point. <code>VpcConfiguration</code> does not apply to multi-region access points. If the access preview is for a new resource and neither is specified, the access preview uses <code>Internet</code> for the network origin. If the access preview is for an existing resource and neither is specified, the access preview uses the exiting network origin.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3AccessPointConfiguration',
    description:
      'The configuration for an Amazon S3 access point or multi-region access point for the bucket. You can propose up to 10 access points or multi-region access points per bucket. If the proposed Amazon S3 access point configuration is for an existing bucket, the access preview uses the proposed access point configuration in place of the existing access points. To propose an access point without a policy, you can provide an empty string as the access point policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/creating-access-points.html">Creating access points</a>. For more information about access point policy limits, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-points-restrictions-limitations.html">Access points restrictions and limitations</a>.',
  },
)

export type S3AccessPointConfiguration = Static<typeof S3AccessPointConfigurationSchema>

export const S3AccessPointConfigurationsMapSchema = Type.Record(
  Type.String(),
  S3AccessPointConfigurationSchema,
  { ref: 'S3AccessPointConfigurationsMap' },
)

export type S3AccessPointConfigurationsMap = Static<typeof S3AccessPointConfigurationsMapSchema>

export const S3BucketConfigurationSchema = Type.Object(
  {
    bucketPolicy: Type.Optional(
      Type.Intersect([
        S3BucketPolicySchema,
        Type.Any({ description: 'The proposed bucket policy for the Amazon S3 bucket.' }),
      ]),
    ),
    bucketAclGrants: Type.Optional(
      Type.Intersect([
        S3BucketAclGrantConfigurationsListSchema,
        Type.Any({
          description:
            'The proposed list of ACL grants for the Amazon S3 bucket. You can propose up to 100 ACL grants per bucket. If the proposed grant configuration is for an existing bucket, the access preview uses the proposed list of grant configurations in place of the existing grants. Otherwise, the access preview uses the existing grants for the bucket.',
        }),
      ]),
    ),
    bucketPublicAccessBlock: Type.Optional(
      Type.Intersect([
        S3PublicAccessBlockConfigurationSchema,
        Type.Any({
          description: 'The proposed block public access configuration for the Amazon S3 bucket.',
        }),
      ]),
    ),
    accessPoints: Type.Optional(
      Type.Intersect([
        S3AccessPointConfigurationsMapSchema,
        Type.Any({
          description:
            'The configuration of Amazon S3 access points or multi-region access points for the bucket. You can propose up to 10 new access points per bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3BucketConfiguration',
    description:
      'Proposed access control configuration for an Amazon S3 bucket. You can propose a configuration for a new Amazon S3 bucket or an existing Amazon S3 bucket that you own by specifying the Amazon S3 bucket policy, bucket ACLs, bucket BPA settings, Amazon S3 access points, and multi-region access points attached to the bucket. If the configuration is for an existing Amazon S3 bucket and you do not specify the Amazon S3 bucket policy, the access preview uses the existing policy attached to the bucket. If the access preview is for a new resource and you do not specify the Amazon S3 bucket policy, the access preview assumes a bucket without a policy. To propose deletion of an existing bucket policy, you can specify an empty string. For more information about bucket policy limits, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/example-bucket-policies.html">Bucket Policy Examples</a>.',
  },
)

export type S3BucketConfiguration = Static<typeof S3BucketConfigurationSchema>

export const SnsTopicPolicySchema = Type.String({
  ref: 'SnsTopicPolicy',
  minLength: 0,
  maxLength: 30720,
})

export type SnsTopicPolicy = Static<typeof SnsTopicPolicySchema>

export const SnsTopicConfigurationSchema = Type.Object(
  {
    topicPolicy: Type.Optional(
      Type.Intersect([
        SnsTopicPolicySchema,
        Type.Any({
          description:
            'The JSON policy text that defines who can access an Amazon SNS topic. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-access-policy-use-cases.html">Example cases for Amazon SNS access control</a> in the <i>Amazon SNS Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SnsTopicConfiguration',
    description:
      'The proposed access control configuration for an Amazon SNS topic. You can propose a configuration for a new Amazon SNS topic or an existing Amazon SNS topic that you own by specifying the policy. If the configuration is for an existing Amazon SNS topic and you do not specify the Amazon SNS policy, then the access preview uses the existing Amazon SNS policy for the topic. If the access preview is for a new resource and you do not specify the policy, then the access preview assumes an Amazon SNS topic without a policy. To propose deletion of an existing Amazon SNS topic policy, you can specify an empty string for the Amazon SNS policy. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Topic.html">Topic</a>.',
  },
)

export type SnsTopicConfiguration = Static<typeof SnsTopicConfigurationSchema>

export const SqsQueuePolicySchema = Type.String({ ref: 'SqsQueuePolicy' })

export type SqsQueuePolicy = Static<typeof SqsQueuePolicySchema>

export const SqsQueueConfigurationSchema = Type.Object(
  {
    queuePolicy: Type.Optional(
      Type.Intersect([
        SqsQueuePolicySchema,
        Type.Any({ description: ' The proposed resource policy for the Amazon SQS queue. ' }),
      ]),
    ),
  },
  {
    ref: 'SqsQueueConfiguration',
    description:
      'The proposed access control configuration for an Amazon SQS queue. You can propose a configuration for a new Amazon SQS queue or an existing Amazon SQS queue that you own by specifying the Amazon SQS policy. If the configuration is for an existing Amazon SQS queue and you do not specify the Amazon SQS policy, the access preview uses the existing Amazon SQS policy for the queue. If the access preview is for a new resource and you do not specify the policy, the access preview assumes an Amazon SQS queue without a policy. To propose deletion of an existing Amazon SQS queue policy, you can specify an empty string for the Amazon SQS policy. For more information about Amazon SQS policy limits, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-policies.html">Quotas related to policies</a>.',
  },
)

export type SqsQueueConfiguration = Static<typeof SqsQueueConfigurationSchema>

export const ConfigurationSchema = Type.Object(
  {
    ebsSnapshot: Type.Optional(
      Type.Intersect([
        EbsSnapshotConfigurationSchema,
        Type.Any({
          description: 'The access control configuration is for an Amazon EBS volume snapshot.',
        }),
      ]),
    ),
    ecrRepository: Type.Optional(
      Type.Intersect([
        EcrRepositoryConfigurationSchema,
        Type.Any({
          description: 'The access control configuration is for an Amazon ECR repository.',
        }),
      ]),
    ),
    iamRole: Type.Optional(
      Type.Intersect([
        IamRoleConfigurationSchema,
        Type.Any({ description: 'The access control configuration is for an IAM role. ' }),
      ]),
    ),
    efsFileSystem: Type.Optional(
      Type.Intersect([
        EfsFileSystemConfigurationSchema,
        Type.Any({
          description: 'The access control configuration is for an Amazon EFS file system.',
        }),
      ]),
    ),
    kmsKey: Type.Optional(
      Type.Intersect([
        KmsKeyConfigurationSchema,
        Type.Any({ description: 'The access control configuration is for a KMS key. ' }),
      ]),
    ),
    rdsDbClusterSnapshot: Type.Optional(
      Type.Intersect([
        RdsDbClusterSnapshotConfigurationSchema,
        Type.Any({
          description: 'The access control configuration is for an Amazon RDS DB cluster snapshot.',
        }),
      ]),
    ),
    rdsDbSnapshot: Type.Optional(
      Type.Intersect([
        RdsDbSnapshotConfigurationSchema,
        Type.Any({
          description: 'The access control configuration is for an Amazon RDS DB snapshot.',
        }),
      ]),
    ),
    secretsManagerSecret: Type.Optional(
      Type.Intersect([
        SecretsManagerSecretConfigurationSchema,
        Type.Any({
          description: 'The access control configuration is for a Secrets Manager secret.',
        }),
      ]),
    ),
    s3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketConfigurationSchema,
        Type.Any({ description: 'The access control configuration is for an Amazon S3 Bucket. ' }),
      ]),
    ),
    snsTopic: Type.Optional(
      Type.Intersect([
        SnsTopicConfigurationSchema,
        Type.Any({ description: 'The access control configuration is for an Amazon SNS topic' }),
      ]),
    ),
    sqsQueue: Type.Optional(
      Type.Intersect([
        SqsQueueConfigurationSchema,
        Type.Any({ description: 'The access control configuration is for an Amazon SQS queue. ' }),
      ]),
    ),
  },
  {
    ref: 'Configuration',
    description:
      'Access control configuration structures for your resource. You specify the configuration as a type-value pair. You can specify only one type of access control configuration.',
  },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const AnalyzerArnSchema = Type.String({
  ref: 'AnalyzerArn',
  pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
})

export type AnalyzerArn = Static<typeof AnalyzerArnSchema>

export const CreateAnalyzerResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AnalyzerArnSchema,
        Type.Any({ description: 'The ARN of the analyzer that was created by the request.' }),
      ]),
    ),
  },
  {
    ref: 'CreateAnalyzerResponse',
    description: 'The response to the request to create an analyzer.',
  },
)

export type CreateAnalyzerResponse = Static<typeof CreateAnalyzerResponseSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '[A-Za-z][A-Za-z0-9_.-]*',
  minLength: 1,
  maxLength: 255,
})

export type Name = Static<typeof NameSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ValueListSchema = Type.Array(StringSchema, {
  ref: 'ValueList',
  minItems: 1,
  maxItems: 20,
})

export type ValueList = Static<typeof ValueListSchema>

export const CriterionSchema = Type.Object(
  {
    eq: Type.Optional(
      Type.Intersect([
        ValueListSchema,
        Type.Any({
          description: 'An "equals" operator to match for the filter used to create the rule.',
        }),
      ]),
    ),
    neq: Type.Optional(
      Type.Intersect([
        ValueListSchema,
        Type.Any({
          description: 'A "not equals" operator to match for the filter used to create the rule.',
        }),
      ]),
    ),
    contains: Type.Optional(
      Type.Intersect([
        ValueListSchema,
        Type.Any({
          description: 'A "contains" operator to match for the filter used to create the rule.',
        }),
      ]),
    ),
    exists: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'An "exists" operator to match for the filter used to create the rule. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Criterion',
    description:
      'The criteria to use in the filter that defines the archive rule. For more information on available filter keys, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a>.',
  },
)

export type Criterion = Static<typeof CriterionSchema>

export const FilterCriteriaMapSchema = Type.Record(Type.String(), CriterionSchema, {
  ref: 'FilterCriteriaMap',
})

export type FilterCriteriaMap = Static<typeof FilterCriteriaMapSchema>

export const InlineArchiveRuleSchema = Type.Object(
  {
    ruleName: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the rule.' })]),
    filter: Type.Intersect([
      FilterCriteriaMapSchema,
      Type.Any({ description: 'The condition and values for a criterion.' }),
    ]),
  },
  {
    ref: 'InlineArchiveRule',
    description:
      'An criterion statement in an archive rule. Each archive rule may have multiple criteria.',
  },
)

export type InlineArchiveRule = Static<typeof InlineArchiveRuleSchema>

export const ConfigurationsMapSchema = Type.Record(Type.String(), ConfigurationSchema, {
  ref: 'ConfigurationsMap',
})

export type ConfigurationsMap = Static<typeof ConfigurationsMapSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AccessPreviewStatusSchema = Type.Union(
  [Type.Literal('COMPLETED'), Type.Literal('CREATING'), Type.Literal('FAILED')],
  { ref: 'AccessPreviewStatus' },
)

export type AccessPreviewStatus = Static<typeof AccessPreviewStatusSchema>

export const AccessPreviewStatusReasonCodeSchema = Type.Union(
  [Type.Literal('INTERNAL_ERROR'), Type.Literal('INVALID_CONFIGURATION')],
  { ref: 'AccessPreviewStatusReasonCode' },
)

export type AccessPreviewStatusReasonCode = Static<typeof AccessPreviewStatusReasonCodeSchema>

export const AccessPreviewStatusReasonSchema = Type.Object(
  {
    code: Type.Intersect([
      AccessPreviewStatusReasonCodeSchema,
      Type.Any({ description: 'The reason code for the current status of the access preview.' }),
    ]),
  },
  {
    ref: 'AccessPreviewStatusReason',
    description:
      'Provides more details about the current status of the access preview. For example, if the creation of the access preview fails, a <code>Failed</code> status is returned. This failure can be due to an internal issue with the analysis or due to an invalid proposed resource configuration.',
  },
)

export type AccessPreviewStatusReason = Static<typeof AccessPreviewStatusReasonSchema>

export const AccessPreviewSchema = Type.Object(
  {
    id: Type.Intersect([
      AccessPreviewIdSchema,
      Type.Any({ description: 'The unique ID for the access preview.' }),
    ]),
    analyzerArn: Type.Intersect([
      AnalyzerArnSchema,
      Type.Any({ description: 'The ARN of the analyzer used to generate the access preview.' }),
    ]),
    configurations: Type.Intersect([
      ConfigurationsMapSchema,
      Type.Any({ description: 'A map of resource ARNs for the proposed resource configuration.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the access preview was created.' }),
    ]),
    status: Type.Intersect([
      AccessPreviewStatusSchema,
      Type.Any({
        description:
          '<p>The status of the access preview.</p> <ul> <li> <p> <code>Creating</code> - The access preview creation is in progress.</p> </li> <li> <p> <code>Completed</code> - The access preview is complete. You can preview findings for external access to the resource.</p> </li> <li> <p> <code>Failed</code> - The access preview creation has failed.</p> </li> </ul>',
      }),
    ]),
    statusReason: Type.Optional(
      Type.Intersect([
        AccessPreviewStatusReasonSchema,
        Type.Any({
          description:
            '<p>Provides more details about the current status of the access preview.</p> <p>For example, if the creation of the access preview fails, a <code>Failed</code> status is returned. This failure can be due to an internal issue with the analysis or due to an invalid resource configuration.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AccessPreview', description: 'Contains information about an access preview.' },
)

export type AccessPreview = Static<typeof AccessPreviewSchema>

export const GetAccessPreviewResponseSchema = Type.Object(
  {
    accessPreview: Type.Intersect([
      AccessPreviewSchema,
      Type.Any({ description: 'An object that contains information about the access preview.' }),
    ]),
  },
  { ref: 'GetAccessPreviewResponse' },
)

export type GetAccessPreviewResponse = Static<typeof GetAccessPreviewResponseSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: 'arn:[^:]*:[^:]*:[^:]*:[^:]*:.*',
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ResourceTypeSchema = Type.Union(
  [
    Type.Literal('AWS::S3::Bucket'),
    Type.Literal('AWS::IAM::Role'),
    Type.Literal('AWS::SQS::Queue'),
    Type.Literal('AWS::Lambda::Function'),
    Type.Literal('AWS::Lambda::LayerVersion'),
    Type.Literal('AWS::KMS::Key'),
    Type.Literal('AWS::SecretsManager::Secret'),
    Type.Literal('AWS::EFS::FileSystem'),
    Type.Literal('AWS::EC2::Snapshot'),
    Type.Literal('AWS::ECR::Repository'),
    Type.Literal('AWS::RDS::DBSnapshot'),
    Type.Literal('AWS::RDS::DBClusterSnapshot'),
    Type.Literal('AWS::SNS::Topic'),
  ],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ActionListSchema = Type.Array(StringSchema, { ref: 'ActionList' })

export type ActionList = Static<typeof ActionListSchema>

export const SharedViaListSchema = Type.Array(StringSchema, { ref: 'SharedViaList' })

export type SharedViaList = Static<typeof SharedViaListSchema>

export const FindingStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('ARCHIVED'), Type.Literal('RESOLVED')],
  { ref: 'FindingStatus' },
)

export type FindingStatus = Static<typeof FindingStatusSchema>

export const AnalyzedResourceSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The ARN of the resource that was analyzed.' }),
    ]),
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The type of the resource that was analyzed.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the finding was created.' }),
    ]),
    analyzedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the resource was analyzed.' }),
    ]),
    updatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the finding was updated.' }),
    ]),
    isPublic: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates whether the policy that generated the finding grants public access to the resource.',
      }),
    ]),
    actions: Type.Optional(
      Type.Intersect([
        ActionListSchema,
        Type.Any({
          description:
            'The actions that an external principal is granted permission to use by the policy that generated the finding.',
        }),
      ]),
    ),
    sharedVia: Type.Optional(
      Type.Intersect([
        SharedViaListSchema,
        Type.Any({
          description:
            'Indicates how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        FindingStatusSchema,
        Type.Any({
          description: 'The current status of the finding generated from the analyzed resource.',
        }),
      ]),
    ),
    resourceOwnerAccount: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services account ID that owns the resource.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'An error message.' })]),
    ),
  },
  { ref: 'AnalyzedResource', description: 'Contains details about the analyzed resource.' },
)

export type AnalyzedResource = Static<typeof AnalyzedResourceSchema>

export const GetAnalyzedResourceResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.Intersect([
        AnalyzedResourceSchema,
        Type.Any({
          description:
            'An <code>AnalyzedResource</code> object that contains information that IAM Access Analyzer found when it analyzed the resource.',
        }),
      ]),
    ),
  },
  { ref: 'GetAnalyzedResourceResponse', description: 'The response to the request.' },
)

export type GetAnalyzedResourceResponse = Static<typeof GetAnalyzedResourceResponseSchema>

export const TypeSchema = Type.Union([Type.Literal('ACCOUNT'), Type.Literal('ORGANIZATION')], {
  ref: 'Type',
})

export type TypeType = Static<typeof TypeSchema>

export const TagsMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'TagsMap' })

export type TagsMap = Static<typeof TagsMapSchema>

export const AnalyzerStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('CREATING'),
    Type.Literal('DISABLED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'AnalyzerStatus' },
)

export type AnalyzerStatus = Static<typeof AnalyzerStatusSchema>

export const ReasonCodeSchema = Type.Union(
  [
    Type.Literal('AWS_SERVICE_ACCESS_DISABLED'),
    Type.Literal('DELEGATED_ADMINISTRATOR_DEREGISTERED'),
    Type.Literal('ORGANIZATION_DELETED'),
    Type.Literal('SERVICE_LINKED_ROLE_CREATION_FAILED'),
  ],
  { ref: 'ReasonCode' },
)

export type ReasonCode = Static<typeof ReasonCodeSchema>

export const StatusReasonSchema = Type.Object(
  {
    code: Type.Intersect([
      ReasonCodeSchema,
      Type.Any({ description: 'The reason code for the current status of the analyzer.' }),
    ]),
  },
  {
    ref: 'StatusReason',
    description:
      'Provides more details about the current status of the analyzer. For example, if the creation for the analyzer fails, a <code>Failed</code> status is returned. For an analyzer with organization as the type, this failure can be due to an issue with creating the service-linked roles required in the member accounts of the Amazon Web Services organization.',
  },
)

export type StatusReason = Static<typeof StatusReasonSchema>

export const AnalyzerSummarySchema = Type.Object(
  {
    arn: Type.Intersect([AnalyzerArnSchema, Type.Any({ description: 'The ARN of the analyzer.' })]),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the analyzer.' })]),
    type: Type.Intersect([
      TypeSchema,
      Type.Any({
        description:
          'The type of analyzer, which corresponds to the zone of trust chosen for the analyzer.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'A timestamp for the time at which the analyzer was created.' }),
    ]),
    lastResourceAnalyzed: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource that was most recently analyzed by the analyzer.' }),
      ]),
    ),
    lastResourceAnalyzedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time at which the most recently analyzed resource was analyzed.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'The tags added to the analyzer.' })]),
    ),
    status: Type.Intersect([
      AnalyzerStatusSchema,
      Type.Any({
        description:
          'The status of the analyzer. An <code>Active</code> analyzer successfully monitors supported resources and generates new findings. The analyzer is <code>Disabled</code> when a user action, such as removing trusted access for Identity and Access Management Access Analyzer from Organizations, causes the analyzer to stop generating new findings. The status is <code>Creating</code> when the analyzer creation is in progress and <code>Failed</code> when the analyzer creation has failed. ',
      }),
    ]),
    statusReason: Type.Optional(
      Type.Intersect([
        StatusReasonSchema,
        Type.Any({
          description:
            'The <code>statusReason</code> provides more details about the current status of the analyzer. For example, if the creation for the analyzer fails, a <code>Failed</code> status is returned. For an analyzer with organization as the type, this failure can be due to an issue with creating the service-linked roles required in the member accounts of the Amazon Web Services organization.',
        }),
      ]),
    ),
  },
  { ref: 'AnalyzerSummary', description: 'Contains information about the analyzer.' },
)

export type AnalyzerSummary = Static<typeof AnalyzerSummarySchema>

export const GetAnalyzerResponseSchema = Type.Object(
  {
    analyzer: Type.Intersect([
      AnalyzerSummarySchema,
      Type.Any({
        description:
          'An <code>AnalyzerSummary</code> object that contains information about the analyzer.',
      }),
    ]),
  },
  { ref: 'GetAnalyzerResponse', description: 'The response to the request.' },
)

export type GetAnalyzerResponse = Static<typeof GetAnalyzerResponseSchema>

export const ArchiveRuleSummarySchema = Type.Object(
  {
    ruleName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the archive rule.' }),
    ]),
    filter: Type.Intersect([
      FilterCriteriaMapSchema,
      Type.Any({ description: 'A filter used to define the archive rule.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the archive rule was created.' }),
    ]),
    updatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the archive rule was last updated.' }),
    ]),
  },
  { ref: 'ArchiveRuleSummary', description: 'Contains information about an archive rule.' },
)

export type ArchiveRuleSummary = Static<typeof ArchiveRuleSummarySchema>

export const GetArchiveRuleResponseSchema = Type.Object(
  { archiveRule: ArchiveRuleSummarySchema },
  { ref: 'GetArchiveRuleResponse', description: 'The response to the request.' },
)

export type GetArchiveRuleResponse = Static<typeof GetArchiveRuleResponseSchema>

export const FindingIdSchema = Type.String({ ref: 'FindingId' })

export type FindingId = Static<typeof FindingIdSchema>

export const PrincipalMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'PrincipalMap' })

export type PrincipalMap = Static<typeof PrincipalMapSchema>

export const ConditionKeyMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'ConditionKeyMap',
})

export type ConditionKeyMap = Static<typeof ConditionKeyMapSchema>

export const FindingSourceTypeSchema = Type.Union(
  [
    Type.Literal('POLICY'),
    Type.Literal('BUCKET_ACL'),
    Type.Literal('S3_ACCESS_POINT'),
    Type.Literal('S3_ACCESS_POINT_ACCOUNT'),
  ],
  { ref: 'FindingSourceType' },
)

export type FindingSourceType = Static<typeof FindingSourceTypeSchema>

export const FindingSourceDetailSchema = Type.Object(
  {
    accessPointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the access point that generated the finding. The ARN format depends on whether the ARN represents an access point or a multi-region access point.',
        }),
      ]),
    ),
    accessPointAccount: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The account of the cross-account access point that generated the finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'FindingSourceDetail',
    description:
      'Includes details about how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
  },
)

export type FindingSourceDetail = Static<typeof FindingSourceDetailSchema>

export const FindingSourceSchema = Type.Object(
  {
    type: Type.Intersect([
      FindingSourceTypeSchema,
      Type.Any({ description: 'Indicates the type of access that generated the finding.' }),
    ]),
    detail: Type.Optional(
      Type.Intersect([
        FindingSourceDetailSchema,
        Type.Any({
          description:
            'Includes details about how the access that generated the finding is granted. This is populated for Amazon S3 bucket findings.',
        }),
      ]),
    ),
  },
  {
    ref: 'FindingSource',
    description:
      'The source of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
  },
)

export type FindingSource = Static<typeof FindingSourceSchema>

export const FindingSourceListSchema = Type.Array(FindingSourceSchema, { ref: 'FindingSourceList' })

export type FindingSourceList = Static<typeof FindingSourceListSchema>

export const FindingSchema = Type.Object(
  {
    id: Type.Intersect([FindingIdSchema, Type.Any({ description: 'The ID of the finding.' })]),
    principal: Type.Optional(
      Type.Intersect([
        PrincipalMapSchema,
        Type.Any({
          description: 'The external principal that access to a resource within the zone of trust.',
        }),
      ]),
    ),
    action: Type.Optional(
      Type.Intersect([
        ActionListSchema,
        Type.Any({
          description:
            'The action in the analyzed policy statement that an external principal has permission to use.',
        }),
      ]),
    ),
    resource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource that an external principal has access to.' }),
      ]),
    ),
    isPublic: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the policy that generated the finding allows public access to the resource.',
        }),
      ]),
    ),
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The type of the resource identified in the finding.' }),
    ]),
    condition: Type.Intersect([
      ConditionKeyMapSchema,
      Type.Any({
        description: 'The condition in the analyzed policy statement that resulted in a finding.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the finding was generated.' }),
    ]),
    analyzedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the resource was analyzed.' }),
    ]),
    updatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the finding was updated.' }),
    ]),
    status: Type.Intersect([
      FindingStatusSchema,
      Type.Any({ description: 'The current status of the finding.' }),
    ]),
    resourceOwnerAccount: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services account ID that owns the resource.' }),
    ]),
    error: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'An error.' })])),
    sources: Type.Optional(
      Type.Intersect([
        FindingSourceListSchema,
        Type.Any({
          description:
            'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
        }),
      ]),
    ),
  },
  { ref: 'Finding', description: 'Contains information about a finding.' },
)

export type Finding = Static<typeof FindingSchema>

export const GetFindingResponseSchema = Type.Object(
  {
    finding: Type.Optional(
      Type.Intersect([
        FindingSchema,
        Type.Any({ description: 'A <code>finding</code> object that contains finding details.' }),
      ]),
    ),
  },
  { ref: 'GetFindingResponse', description: 'The response to the request.' },
)

export type GetFindingResponse = Static<typeof GetFindingResponseSchema>

export const JobIdSchema = Type.String({ ref: 'JobId' })

export type JobId = Static<typeof JobIdSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobErrorCodeSchema = Type.Union(
  [
    Type.Literal('AUTHORIZATION_ERROR'),
    Type.Literal('RESOURCE_NOT_FOUND_ERROR'),
    Type.Literal('SERVICE_QUOTA_EXCEEDED_ERROR'),
    Type.Literal('SERVICE_ERROR'),
  ],
  { ref: 'JobErrorCode' },
)

export type JobErrorCode = Static<typeof JobErrorCodeSchema>

export const JobErrorSchema = Type.Object(
  {
    code: Type.Intersect([JobErrorCodeSchema, Type.Any({ description: 'The job error code.' })]),
    message: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specific information about the error. For example, which service quota was exceeded or which resource was not found.',
      }),
    ]),
  },
  { ref: 'JobError', description: 'Contains the details about the policy generation error.' },
)

export type JobError = Static<typeof JobErrorSchema>

export const JobDetailsSchema = Type.Object(
  {
    jobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
      }),
    ]),
    status: Type.Intersect([
      JobStatusSchema,
      Type.Any({ description: 'The status of the job request.' }),
    ]),
    startedOn: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'A timestamp of when the job was started.' }),
    ]),
    completedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of when the job was completed.' }),
      ]),
    ),
    jobError: Type.Optional(
      Type.Intersect([
        JobErrorSchema,
        Type.Any({ description: 'The job error for the policy generation request.' }),
      ]),
    ),
  },
  { ref: 'JobDetails', description: 'Contains details about the policy generation request.' },
)

export type JobDetails = Static<typeof JobDetailsSchema>

export const GeneratedPolicySchema = Type.Object(
  {
    policy: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The text to use as the content for the new policy. The policy is created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreatePolicy.html">CreatePolicy</a> action.',
      }),
    ]),
  },
  { ref: 'GeneratedPolicy', description: 'Contains the text for the generated policy.' },
)

export type GeneratedPolicy = Static<typeof GeneratedPolicySchema>

export const GeneratedPolicyListSchema = Type.Array(GeneratedPolicySchema, {
  ref: 'GeneratedPolicyList',
})

export type GeneratedPolicyList = Static<typeof GeneratedPolicyListSchema>

export const GeneratedPolicyResultSchema = Type.Object(
  {
    properties: Type.Any({
      description:
        'A <code>GeneratedPolicyProperties</code> object that contains properties of the generated policy.',
    }),
    generatedPolicies: Type.Optional(
      Type.Intersect([
        GeneratedPolicyListSchema,
        Type.Any({
          description:
            'The text to use as the content for the new policy. The policy is created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreatePolicy.html">CreatePolicy</a> action.',
        }),
      ]),
    ),
  },
  {
    ref: 'GeneratedPolicyResult',
    description: 'Contains the text for the generated policy and its details.',
  },
)

export type GeneratedPolicyResult = Static<typeof GeneratedPolicyResultSchema>

export const GetGeneratedPolicyResponseSchema = Type.Object(
  {
    jobDetails: Type.Intersect([
      JobDetailsSchema,
      Type.Any({
        description:
          'A <code>GeneratedPolicyDetails</code> object that contains details about the generated policy.',
      }),
    ]),
    generatedPolicyResult: Type.Intersect([
      GeneratedPolicyResultSchema,
      Type.Any({
        description:
          'A <code>GeneratedPolicyResult</code> object that contains the generated policies and associated details.',
      }),
    ]),
  },
  { ref: 'GetGeneratedPolicyResponse' },
)

export type GetGeneratedPolicyResponse = Static<typeof GetGeneratedPolicyResponseSchema>

export const AccessPreviewFindingIdSchema = Type.String({ ref: 'AccessPreviewFindingId' })

export type AccessPreviewFindingId = Static<typeof AccessPreviewFindingIdSchema>

export const FindingChangeTypeSchema = Type.Union(
  [Type.Literal('CHANGED'), Type.Literal('NEW'), Type.Literal('UNCHANGED')],
  { ref: 'FindingChangeType' },
)

export type FindingChangeType = Static<typeof FindingChangeTypeSchema>

export const AccessPreviewFindingSchema = Type.Object(
  {
    id: Type.Intersect([
      AccessPreviewFindingIdSchema,
      Type.Any({
        description:
          'The ID of the access preview finding. This ID uniquely identifies the element in the list of access preview findings and is not related to the finding ID in Access Analyzer.',
      }),
    ]),
    existingFindingId: Type.Optional(
      Type.Intersect([
        FindingIdSchema,
        Type.Any({
          description:
            'The existing ID of the finding in IAM Access Analyzer, provided only for existing findings.',
        }),
      ]),
    ),
    existingFindingStatus: Type.Optional(
      Type.Intersect([
        FindingStatusSchema,
        Type.Any({
          description: 'The existing status of the finding, provided only for existing findings.',
        }),
      ]),
    ),
    principal: Type.Optional(
      Type.Intersect([
        PrincipalMapSchema,
        Type.Any({
          description:
            'The external principal that has access to a resource within the zone of trust.',
        }),
      ]),
    ),
    action: Type.Optional(
      Type.Intersect([
        ActionListSchema,
        Type.Any({
          description:
            'The action in the analyzed policy statement that an external principal has permission to perform.',
        }),
      ]),
    ),
    condition: Type.Optional(
      Type.Intersect([
        ConditionKeyMapSchema,
        Type.Any({
          description: 'The condition in the analyzed policy statement that resulted in a finding.',
        }),
      ]),
    ),
    resource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The resource that an external principal has access to. This is the resource associated with the access preview.',
        }),
      ]),
    ),
    isPublic: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the policy that generated the finding allows public access to the resource.',
        }),
      ]),
    ),
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The type of the resource that can be accessed in the finding.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the access preview finding was created.' }),
    ]),
    changeType: Type.Intersect([
      FindingChangeTypeSchema,
      Type.Any({
        description:
          '<p>Provides context on how the access preview finding compares to existing access identified in IAM Access Analyzer.</p> <ul> <li> <p> <code>New</code> - The finding is for newly-introduced access.</p> </li> <li> <p> <code>Unchanged</code> - The preview finding is an existing finding that would remain unchanged.</p> </li> <li> <p> <code>Changed</code> - The preview finding is an existing finding with a change in status.</p> </li> </ul> <p>For example, a <code>Changed</code> finding with preview status <code>Resolved</code> and existing status <code>Active</code> indicates the existing <code>Active</code> finding would become <code>Resolved</code> as a result of the proposed permissions change.</p>',
      }),
    ]),
    status: Type.Intersect([
      FindingStatusSchema,
      Type.Any({
        description:
          'The preview status of the finding. This is what the status of the finding would be after permissions deployment. For example, a <code>Changed</code> finding with preview status <code>Resolved</code> and existing status <code>Active</code> indicates the existing <code>Active</code> finding would become <code>Resolved</code> as a result of the proposed permissions change.',
      }),
    ]),
    resourceOwnerAccount: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
      }),
    ]),
    error: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'An error.' })])),
    sources: Type.Optional(
      Type.Intersect([
        FindingSourceListSchema,
        Type.Any({
          description:
            'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccessPreviewFinding',
    description: 'An access preview finding generated by the access preview.',
  },
)

export type AccessPreviewFinding = Static<typeof AccessPreviewFindingSchema>

export const AccessPreviewFindingsListSchema = Type.Array(AccessPreviewFindingSchema, {
  ref: 'AccessPreviewFindingsList',
})

export type AccessPreviewFindingsList = Static<typeof AccessPreviewFindingsListSchema>

export const TokenSchema = Type.String({ ref: 'Token' })

export type Token = Static<typeof TokenSchema>

export const ListAccessPreviewFindingsResponseSchema = Type.Object(
  {
    findings: Type.Intersect([
      AccessPreviewFindingsListSchema,
      Type.Any({
        description: 'A list of access preview findings that match the specified filter criteria.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
  },
  { ref: 'ListAccessPreviewFindingsResponse' },
)

export type ListAccessPreviewFindingsResponse = Static<
  typeof ListAccessPreviewFindingsResponseSchema
>

export const AccessPreviewSummarySchema = Type.Object(
  {
    id: Type.Intersect([
      AccessPreviewIdSchema,
      Type.Any({ description: 'The unique ID for the access preview.' }),
    ]),
    analyzerArn: Type.Intersect([
      AnalyzerArnSchema,
      Type.Any({ description: 'The ARN of the analyzer used to generate the access preview.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the access preview was created.' }),
    ]),
    status: Type.Intersect([
      AccessPreviewStatusSchema,
      Type.Any({
        description:
          '<p>The status of the access preview.</p> <ul> <li> <p> <code>Creating</code> - The access preview creation is in progress.</p> </li> <li> <p> <code>Completed</code> - The access preview is complete and previews the findings for external access to the resource.</p> </li> <li> <p> <code>Failed</code> - The access preview creation has failed.</p> </li> </ul>',
      }),
    ]),
    statusReason: Type.Optional(AccessPreviewStatusReasonSchema),
  },
  {
    ref: 'AccessPreviewSummary',
    description: 'Contains a summary of information about an access preview.',
  },
)

export type AccessPreviewSummary = Static<typeof AccessPreviewSummarySchema>

export const AccessPreviewsListSchema = Type.Array(AccessPreviewSummarySchema, {
  ref: 'AccessPreviewsList',
})

export type AccessPreviewsList = Static<typeof AccessPreviewsListSchema>

export const ListAccessPreviewsResponseSchema = Type.Object(
  {
    accessPreviews: Type.Intersect([
      AccessPreviewsListSchema,
      Type.Any({ description: 'A list of access previews retrieved for the analyzer.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
  },
  { ref: 'ListAccessPreviewsResponse' },
)

export type ListAccessPreviewsResponse = Static<typeof ListAccessPreviewsResponseSchema>

export const AnalyzedResourceSummarySchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The ARN of the analyzed resource.' }),
    ]),
    resourceOwnerAccount: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services account ID that owns the resource.' }),
    ]),
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The type of resource that was analyzed.' }),
    ]),
  },
  { ref: 'AnalyzedResourceSummary', description: 'Contains the ARN of the analyzed resource.' },
)

export type AnalyzedResourceSummary = Static<typeof AnalyzedResourceSummarySchema>

export const AnalyzedResourcesListSchema = Type.Array(AnalyzedResourceSummarySchema, {
  ref: 'AnalyzedResourcesList',
})

export type AnalyzedResourcesList = Static<typeof AnalyzedResourcesListSchema>

export const ListAnalyzedResourcesResponseSchema = Type.Object(
  {
    analyzedResources: Type.Intersect([
      AnalyzedResourcesListSchema,
      Type.Any({ description: 'A list of resources that were analyzed.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
  },
  { ref: 'ListAnalyzedResourcesResponse', description: 'The response to the request.' },
)

export type ListAnalyzedResourcesResponse = Static<typeof ListAnalyzedResourcesResponseSchema>

export const AnalyzersListSchema = Type.Array(AnalyzerSummarySchema, { ref: 'AnalyzersList' })

export type AnalyzersList = Static<typeof AnalyzersListSchema>

export const ListAnalyzersResponseSchema = Type.Object(
  {
    analyzers: Type.Intersect([
      AnalyzersListSchema,
      Type.Any({ description: 'The analyzers retrieved.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
  },
  { ref: 'ListAnalyzersResponse', description: 'The response to the request.' },
)

export type ListAnalyzersResponse = Static<typeof ListAnalyzersResponseSchema>

export const ArchiveRulesListSchema = Type.Array(ArchiveRuleSummarySchema, {
  ref: 'ArchiveRulesList',
})

export type ArchiveRulesList = Static<typeof ArchiveRulesListSchema>

export const ListArchiveRulesResponseSchema = Type.Object(
  {
    archiveRules: Type.Intersect([
      ArchiveRulesListSchema,
      Type.Any({ description: 'A list of archive rules created for the specified analyzer.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
  },
  { ref: 'ListArchiveRulesResponse', description: 'The response to the request.' },
)

export type ListArchiveRulesResponse = Static<typeof ListArchiveRulesResponseSchema>

export const FindingSummarySchema = Type.Object(
  {
    id: Type.Intersect([FindingIdSchema, Type.Any({ description: 'The ID of the finding.' })]),
    principal: Type.Optional(
      Type.Intersect([
        PrincipalMapSchema,
        Type.Any({
          description:
            'The external principal that has access to a resource within the zone of trust.',
        }),
      ]),
    ),
    action: Type.Optional(
      Type.Intersect([
        ActionListSchema,
        Type.Any({
          description:
            'The action in the analyzed policy statement that an external principal has permission to use.',
        }),
      ]),
    ),
    resource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource that the external principal has access to.' }),
      ]),
    ),
    isPublic: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the finding reports a resource that has a policy that allows public access.',
        }),
      ]),
    ),
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description: 'The type of the resource that the external principal has access to.',
      }),
    ]),
    condition: Type.Intersect([
      ConditionKeyMapSchema,
      Type.Any({
        description: 'The condition in the analyzed policy statement that resulted in a finding.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the finding was created.' }),
    ]),
    analyzedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The time at which the resource-based policy that generated the finding was analyzed.',
      }),
    ]),
    updatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time at which the finding was most recently updated.' }),
    ]),
    status: Type.Intersect([
      FindingStatusSchema,
      Type.Any({ description: 'The status of the finding.' }),
    ]),
    resourceOwnerAccount: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services account ID that owns the resource.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error that resulted in an Error finding.' }),
      ]),
    ),
    sources: Type.Optional(
      Type.Intersect([
        FindingSourceListSchema,
        Type.Any({
          description:
            'The sources of the finding. This indicates how the access that generated the finding is granted. It is populated for Amazon S3 bucket findings.',
        }),
      ]),
    ),
  },
  { ref: 'FindingSummary', description: 'Contains information about a finding.' },
)

export type FindingSummary = Static<typeof FindingSummarySchema>

export const FindingsListSchema = Type.Array(FindingSummarySchema, { ref: 'FindingsList' })

export type FindingsList = Static<typeof FindingsListSchema>

export const ListFindingsResponseSchema = Type.Object(
  {
    findings: Type.Intersect([
      FindingsListSchema,
      Type.Any({
        description:
          'A list of findings retrieved from the analyzer that match the filter criteria specified, if any.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
  },
  { ref: 'ListFindingsResponse', description: 'The response to the request.' },
)

export type ListFindingsResponse = Static<typeof ListFindingsResponseSchema>

export const OrderBySchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'OrderBy',
})

export type OrderBy = Static<typeof OrderBySchema>

export const PrincipalArnSchema = Type.String({
  ref: 'PrincipalArn',
  pattern: 'arn:[^:]*:iam::[^:]*:(role|user)/.{1,576}',
})

export type PrincipalArn = Static<typeof PrincipalArnSchema>

export const PolicyGenerationSchema = Type.Object(
  {
    jobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
      }),
    ]),
    principalArn: Type.Intersect([
      PrincipalArnSchema,
      Type.Any({
        description:
          'The ARN of the IAM entity (user or role) for which you are generating a policy.',
      }),
    ]),
    status: Type.Intersect([
      JobStatusSchema,
      Type.Any({ description: 'The status of the policy generation request.' }),
    ]),
    startedOn: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'A timestamp of when the policy generation started.' }),
    ]),
    completedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of when the policy generation was completed.' }),
      ]),
    ),
  },
  {
    ref: 'PolicyGeneration',
    description: 'Contains details about the policy generation status and properties.',
  },
)

export type PolicyGeneration = Static<typeof PolicyGenerationSchema>

export const PolicyGenerationListSchema = Type.Array(PolicyGenerationSchema, {
  ref: 'PolicyGenerationList',
})

export type PolicyGenerationList = Static<typeof PolicyGenerationListSchema>

export const ListPolicyGenerationsResponseSchema = Type.Object(
  {
    policyGenerations: Type.Intersect([
      PolicyGenerationListSchema,
      Type.Any({
        description:
          'A <code>PolicyGeneration</code> object that contains details about the generated policy.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
  },
  { ref: 'ListPolicyGenerationsResponse' },
)

export type ListPolicyGenerationsResponse = Static<typeof ListPolicyGenerationsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'The tags that are applied to the specified resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse', description: 'The response to the request.' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const StartPolicyGenerationResponseSchema = Type.Object(
  {
    jobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The <code>JobId</code> that is returned by the <code>StartPolicyGeneration</code> operation. The <code>JobId</code> can be used with <code>GetGeneratedPolicy</code> to retrieve the generated policies or used with <code>CancelPolicyGeneration</code> to cancel the policy generation request.',
      }),
    ]),
  },
  { ref: 'StartPolicyGenerationResponse' },
)

export type StartPolicyGenerationResponse = Static<typeof StartPolicyGenerationResponseSchema>

export const CloudTrailArnSchema = Type.String({
  ref: 'CloudTrailArn',
  pattern: 'arn:[^:]*:cloudtrail:[^:]*:[^:]*:trail/.{1,576}',
})

export type CloudTrailArn = Static<typeof CloudTrailArnSchema>

export const RegionListSchema = Type.Array(StringSchema, { ref: 'RegionList' })

export type RegionList = Static<typeof RegionListSchema>

export const TrailSchema = Type.Object(
  {
    cloudTrailArn: Type.Intersect([
      CloudTrailArnSchema,
      Type.Any({
        description:
          'Specifies the ARN of the trail. The format of a trail ARN is <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code>.',
      }),
    ]),
    regions: Type.Optional(
      Type.Intersect([
        RegionListSchema,
        Type.Any({
          description:
            'A list of regions to get CloudTrail data from and analyze to generate a policy.',
        }),
      ]),
    ),
    allRegions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Possible values are <code>true</code> or <code>false</code>. If set to <code>true</code>, IAM Access Analyzer retrieves CloudTrail data from all regions to analyze and generate a policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'Trail',
    description: 'Contains details about the CloudTrail trail being analyzed to generate a policy.',
  },
)

export type Trail = Static<typeof TrailSchema>

export const TrailListSchema = Type.Array(TrailSchema, { ref: 'TrailList' })

export type TrailList = Static<typeof TrailListSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:[^:]*:iam::[^:]*:role/.{1,576}',
})

export type RoleArn = Static<typeof RoleArnSchema>

export const TagResourceResponseSchema = Type.Object(
  {},
  { ref: 'TagResourceResponse', description: 'The response to the request.' },
)

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object(
  {},
  { ref: 'UntagResourceResponse', description: 'The response to the request.' },
)

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const ValidatePolicyFindingTypeSchema = Type.Union(
  [
    Type.Literal('ERROR'),
    Type.Literal('SECURITY_WARNING'),
    Type.Literal('SUGGESTION'),
    Type.Literal('WARNING'),
  ],
  { ref: 'ValidatePolicyFindingType' },
)

export type ValidatePolicyFindingType = Static<typeof ValidatePolicyFindingTypeSchema>

export const IssueCodeSchema = Type.String({ ref: 'IssueCode' })

export type IssueCode = Static<typeof IssueCodeSchema>

export const LearnMoreLinkSchema = Type.String({ ref: 'LearnMoreLink' })

export type LearnMoreLink = Static<typeof LearnMoreLinkSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const SubstringSchema = Type.Object(
  {
    start: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The start index of the substring, starting from 0.' }),
    ]),
    length: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The length of the substring.' }),
    ]),
  },
  {
    ref: 'Substring',
    description: 'A reference to a substring of a literal string in a JSON document.',
  },
)

export type Substring = Static<typeof SubstringSchema>

export const PathElementSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Refers to an index in a JSON array.' }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Refers to a key in a JSON object.' }),
      ]),
    ),
    substring: Type.Optional(
      Type.Intersect([
        SubstringSchema,
        Type.Any({ description: 'Refers to a substring of a literal string in a JSON object.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Refers to the value associated with a given key in a JSON object.',
        }),
      ]),
    ),
  },
  {
    ref: 'PathElement',
    description: 'A single element in a path through the JSON representation of a policy.',
  },
)

export type PathElement = Static<typeof PathElementSchema>

export const PathElementListSchema = Type.Array(PathElementSchema, { ref: 'PathElementList' })

export type PathElementList = Static<typeof PathElementListSchema>

export const PositionSchema = Type.Object(
  {
    line: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The line of the position, starting from 1.' }),
    ]),
    column: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The column of the position, starting from 0.' }),
    ]),
    offset: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The offset within the policy that corresponds to the position, starting from 0.',
      }),
    ]),
  },
  { ref: 'Position', description: 'A position in a policy.' },
)

export type Position = Static<typeof PositionSchema>

export const SpanSchema = Type.Object(
  {
    start: Type.Intersect([
      PositionSchema,
      Type.Any({ description: 'The start position of the span (inclusive).' }),
    ]),
    end: Type.Intersect([
      PositionSchema,
      Type.Any({ description: 'The end position of the span (exclusive).' }),
    ]),
  },
  {
    ref: 'Span',
    description:
      'A span in a policy. The span consists of a start position (inclusive) and end position (exclusive).',
  },
)

export type Span = Static<typeof SpanSchema>

export const LocationSchema = Type.Object(
  {
    path: Type.Intersect([
      PathElementListSchema,
      Type.Any({ description: 'A path in a policy, represented as a sequence of path elements.' }),
    ]),
    span: Type.Intersect([SpanSchema, Type.Any({ description: 'A span in a policy.' })]),
  },
  {
    ref: 'Location',
    description:
      'A location in a policy that is represented as a path through the JSON representation and a corresponding span.',
  },
)

export type Location = Static<typeof LocationSchema>

export const LocationListSchema = Type.Array(LocationSchema, { ref: 'LocationList' })

export type LocationList = Static<typeof LocationListSchema>

export const ValidatePolicyFindingSchema = Type.Object(
  {
    findingDetails: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A localized message that explains the finding and provides guidance on how to address it.',
      }),
    ]),
    findingType: Type.Intersect([
      ValidatePolicyFindingTypeSchema,
      Type.Any({
        description:
          '<p>The impact of the finding.</p> <p>Security warnings report when the policy allows access that we consider overly permissive.</p> <p>Errors report when a part of the policy is not functional.</p> <p>Warnings report non-security issues when a policy does not conform to policy writing best practices.</p> <p>Suggestions recommend stylistic improvements in the policy that do not impact access.</p>',
      }),
    ]),
    issueCode: Type.Intersect([
      IssueCodeSchema,
      Type.Any({
        description:
          'The issue code provides an identifier of the issue associated with this finding.',
      }),
    ]),
    learnMoreLink: Type.Intersect([
      LearnMoreLinkSchema,
      Type.Any({ description: 'A link to additional documentation about the type of finding.' }),
    ]),
    locations: Type.Intersect([
      LocationListSchema,
      Type.Any({
        description:
          'The list of locations in the policy document that are related to the finding. The issue code provides a summary of an issue identified by the finding.',
      }),
    ]),
  },
  {
    ref: 'ValidatePolicyFinding',
    description:
      'A finding in a policy. Each finding is an actionable recommendation that can be used to improve the policy.',
  },
)

export type ValidatePolicyFinding = Static<typeof ValidatePolicyFindingSchema>

export const ValidatePolicyFindingListSchema = Type.Array(ValidatePolicyFindingSchema, {
  ref: 'ValidatePolicyFindingList',
})

export type ValidatePolicyFindingList = Static<typeof ValidatePolicyFindingListSchema>

export const ValidatePolicyResponseSchema = Type.Object(
  {
    findings: Type.Intersect([
      ValidatePolicyFindingListSchema,
      Type.Any({
        description:
          'The list of findings in a policy returned by IAM Access Analyzer based on its suite of policy checks.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
  },
  { ref: 'ValidatePolicyResponse' },
)

export type ValidatePolicyResponse = Static<typeof ValidatePolicyResponseSchema>

export const AccessPointArnSchema = Type.String({
  ref: 'AccessPointArn',
  pattern: 'arn:[^:]*:s3:[^:]*:[^:]*:accesspoint/.*',
})

export type AccessPointArn = Static<typeof AccessPointArnSchema>

export const ApplyArchiveRuleRequestSchema = Type.Object(
  {
    analyzerArn: Type.Intersect([
      AnalyzerArnSchema,
      Type.Any({ description: 'The Amazon resource name (ARN) of the analyzer.' }),
    ]),
    ruleName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the rule to apply.' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A client token.' })]),
    ),
  },
  { ref: 'ApplyArchiveRuleRequest', description: 'Retroactively applies an archive rule.' },
)

export type ApplyArchiveRuleRequest = Static<typeof ApplyArchiveRuleRequestSchema>

export const CancelPolicyGenerationRequestSchema = Type.Object(
  {},
  { ref: 'CancelPolicyGenerationRequest' },
)

export type CancelPolicyGenerationRequest = Static<typeof CancelPolicyGenerationRequestSchema>

export const CloudTrailDetailsSchema = Type.Object(
  {
    trails: Type.Intersect([
      TrailListSchema,
      Type.Any({ description: 'A <code>Trail</code> object that contains settings for a trail.' }),
    ]),
    accessRole: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and service last accessed information.',
      }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
      }),
    ]),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
        }),
      ]),
    ),
  },
  { ref: 'CloudTrailDetails', description: 'Contains information about CloudTrail access.' },
)

export type CloudTrailDetails = Static<typeof CloudTrailDetailsSchema>

export const TrailPropertiesSchema = Type.Object(
  {
    cloudTrailArn: Type.Intersect([
      CloudTrailArnSchema,
      Type.Any({
        description:
          'Specifies the ARN of the trail. The format of a trail ARN is <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code>.',
      }),
    ]),
    regions: Type.Optional(
      Type.Intersect([
        RegionListSchema,
        Type.Any({
          description:
            'A list of regions to get CloudTrail data from and analyze to generate a policy.',
        }),
      ]),
    ),
    allRegions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Possible values are <code>true</code> or <code>false</code>. If set to <code>true</code>, IAM Access Analyzer retrieves CloudTrail data from all regions to analyze and generate a policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'TrailProperties',
    description: 'Contains details about the CloudTrail trail being analyzed to generate a policy.',
  },
)

export type TrailProperties = Static<typeof TrailPropertiesSchema>

export const TrailPropertiesListSchema = Type.Array(TrailPropertiesSchema, {
  ref: 'TrailPropertiesList',
})

export type TrailPropertiesList = Static<typeof TrailPropertiesListSchema>

export const CloudTrailPropertiesSchema = Type.Object(
  {
    trailProperties: Type.Intersect([
      TrailPropertiesListSchema,
      Type.Any({
        description:
          'A <code>TrailProperties</code> object that contains settings for trail properties.',
      }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
      }),
    ]),
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
      }),
    ]),
  },
  { ref: 'CloudTrailProperties', description: 'Contains information about CloudTrail access.' },
)

export type CloudTrailProperties = Static<typeof CloudTrailPropertiesSchema>

export const ConfigurationsMapKeySchema = Type.String({ ref: 'ConfigurationsMapKey' })

export type ConfigurationsMapKey = Static<typeof ConfigurationsMapKeySchema>

export const CreateAccessPreviewRequestSchema = Type.Object(
  {
    analyzerArn: Type.Intersect([
      AnalyzerArnSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
      }),
    ]),
    configurations: Type.Intersect([
      ConfigurationsMapSchema,
      Type.Any({
        description:
          'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A client token.' })]),
    ),
  },
  { ref: 'CreateAccessPreviewRequest' },
)

export type CreateAccessPreviewRequest = Static<typeof CreateAccessPreviewRequestSchema>

export const InlineArchiveRulesListSchema = Type.Array(InlineArchiveRuleSchema, {
  ref: 'InlineArchiveRulesList',
})

export type InlineArchiveRulesList = Static<typeof InlineArchiveRulesListSchema>

export const CreateAnalyzerRequestSchema = Type.Object(
  {
    analyzerName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the analyzer to create.' }),
    ]),
    type: Type.Intersect([
      TypeSchema,
      Type.Any({
        description:
          'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
      }),
    ]),
    archiveRules: Type.Optional(
      Type.Intersect([
        InlineArchiveRulesListSchema,
        Type.Any({
          description:
            'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'The tags to apply to the analyzer.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A client token.' })]),
    ),
  },
  { ref: 'CreateAnalyzerRequest', description: 'Creates an analyzer.' },
)

export type CreateAnalyzerRequest = Static<typeof CreateAnalyzerRequestSchema>

export const CreateArchiveRuleRequestSchema = Type.Object(
  {
    ruleName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the rule to create.' }),
    ]),
    filter: Type.Intersect([
      FilterCriteriaMapSchema,
      Type.Any({ description: 'The criteria for the rule.' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A client token.' })]),
    ),
  },
  { ref: 'CreateArchiveRuleRequest', description: 'Creates an archive rule.' },
)

export type CreateArchiveRuleRequest = Static<typeof CreateArchiveRuleRequestSchema>

export const DeleteAnalyzerRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAnalyzerRequest', description: 'Deletes an analyzer.' },
)

export type DeleteAnalyzerRequest = Static<typeof DeleteAnalyzerRequestSchema>

export const DeleteArchiveRuleRequestSchema = Type.Object(
  {},
  { ref: 'DeleteArchiveRuleRequest', description: 'Deletes an archive rule.' },
)

export type DeleteArchiveRuleRequest = Static<typeof DeleteArchiveRuleRequestSchema>

export const FindingIdListSchema = Type.Array(FindingIdSchema, { ref: 'FindingIdList' })

export type FindingIdList = Static<typeof FindingIdListSchema>

export const FindingStatusUpdateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('ARCHIVED')],
  { ref: 'FindingStatusUpdate' },
)

export type FindingStatusUpdate = Static<typeof FindingStatusUpdateSchema>

export const GeneratedPolicyPropertiesSchema = Type.Object(
  {
    isComplete: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This value is set to <code>true</code> if the generated policy contains all possible actions for a service that IAM Access Analyzer identified from the CloudTrail trail that you specified, and <code>false</code> otherwise.',
        }),
      ]),
    ),
    principalArn: Type.Intersect([
      PrincipalArnSchema,
      Type.Any({
        description:
          'The ARN of the IAM entity (user or role) for which you are generating a policy.',
      }),
    ]),
    cloudTrailProperties: Type.Optional(
      Type.Intersect([
        CloudTrailPropertiesSchema,
        Type.Any({
          description: 'Lists details about the <code>Trail</code> used to generated policy.',
        }),
      ]),
    ),
  },
  { ref: 'GeneratedPolicyProperties', description: 'Contains the generated policy details.' },
)

export type GeneratedPolicyProperties = Static<typeof GeneratedPolicyPropertiesSchema>

export const GetAccessPreviewRequestSchema = Type.Object({}, { ref: 'GetAccessPreviewRequest' })

export type GetAccessPreviewRequest = Static<typeof GetAccessPreviewRequestSchema>

export const GetAnalyzedResourceRequestSchema = Type.Object(
  {},
  { ref: 'GetAnalyzedResourceRequest', description: 'Retrieves an analyzed resource.' },
)

export type GetAnalyzedResourceRequest = Static<typeof GetAnalyzedResourceRequestSchema>

export const GetAnalyzerRequestSchema = Type.Object(
  {},
  { ref: 'GetAnalyzerRequest', description: 'Retrieves an analyzer.' },
)

export type GetAnalyzerRequest = Static<typeof GetAnalyzerRequestSchema>

export const GetArchiveRuleRequestSchema = Type.Object(
  {},
  { ref: 'GetArchiveRuleRequest', description: 'Retrieves an archive rule.' },
)

export type GetArchiveRuleRequest = Static<typeof GetArchiveRuleRequestSchema>

export const GetFindingRequestSchema = Type.Object(
  {},
  { ref: 'GetFindingRequest', description: 'Retrieves a finding.' },
)

export type GetFindingRequest = Static<typeof GetFindingRequestSchema>

export const GetGeneratedPolicyRequestSchema = Type.Object({}, { ref: 'GetGeneratedPolicyRequest' })

export type GetGeneratedPolicyRequest = Static<typeof GetGeneratedPolicyRequestSchema>

export const KmsConstraintsKeySchema = Type.String({ ref: 'KmsConstraintsKey' })

export type KmsConstraintsKey = Static<typeof KmsConstraintsKeySchema>

export const ListAccessPreviewFindingsRequestSchema = Type.Object(
  {
    analyzerArn: Type.Intersect([
      AnalyzerArnSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
      }),
    ]),
    filter: Type.Optional(
      Type.Intersect([
        FilterCriteriaMapSchema,
        Type.Any({ description: 'Criteria to filter the returned findings.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  { ref: 'ListAccessPreviewFindingsRequest' },
)

export type ListAccessPreviewFindingsRequest = Static<typeof ListAccessPreviewFindingsRequestSchema>

export const ListAccessPreviewsRequestSchema = Type.Object({}, { ref: 'ListAccessPreviewsRequest' })

export type ListAccessPreviewsRequest = Static<typeof ListAccessPreviewsRequestSchema>

export const ListAnalyzedResourcesRequestSchema = Type.Object(
  {
    analyzerArn: Type.Intersect([
      AnalyzerArnSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
      }),
    ]),
    resourceType: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'The type of resource.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  {
    ref: 'ListAnalyzedResourcesRequest',
    description: 'Retrieves a list of resources that have been analyzed.',
  },
)

export type ListAnalyzedResourcesRequest = Static<typeof ListAnalyzedResourcesRequestSchema>

export const ListAnalyzersRequestSchema = Type.Object(
  {},
  { ref: 'ListAnalyzersRequest', description: 'Retrieves a list of analyzers.' },
)

export type ListAnalyzersRequest = Static<typeof ListAnalyzersRequestSchema>

export const ListArchiveRulesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListArchiveRulesRequest',
    description: 'Retrieves a list of archive rules created for the specified analyzer.',
  },
)

export type ListArchiveRulesRequest = Static<typeof ListArchiveRulesRequestSchema>

export const SortCriteriaSchema = Type.Object(
  {
    attributeName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the attribute to sort on.' }),
      ]),
    ),
    orderBy: Type.Optional(
      Type.Intersect([
        OrderBySchema,
        Type.Any({ description: 'The sort order, ascending or descending.' }),
      ]),
    ),
  },
  { ref: 'SortCriteria', description: 'The criteria used to sort.' },
)

export type SortCriteria = Static<typeof SortCriteriaSchema>

export const ListFindingsRequestSchema = Type.Object(
  {
    analyzerArn: Type.Intersect([
      AnalyzerArnSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
      }),
    ]),
    filter: Type.Optional(
      Type.Intersect([
        FilterCriteriaMapSchema,
        Type.Any({ description: 'A filter to match for the findings to return.' }),
      ]),
    ),
    sort: Type.Optional(
      Type.Intersect([
        SortCriteriaSchema,
        Type.Any({ description: 'The sort order for the findings returned.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used for pagination of results returned.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  {
    ref: 'ListFindingsRequest',
    description: 'Retrieves a list of findings generated by the specified analyzer.',
  },
)

export type ListFindingsRequest = Static<typeof ListFindingsRequestSchema>

export const ListPolicyGenerationsRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListPolicyGenerationsRequestMaxResultsInteger',
  minimum: 1,
})

export type ListPolicyGenerationsRequestMaxResultsInteger = Static<
  typeof ListPolicyGenerationsRequestMaxResultsIntegerSchema
>

export const ListPolicyGenerationsRequestSchema = Type.Object(
  {},
  { ref: 'ListPolicyGenerationsRequest' },
)

export type ListPolicyGenerationsRequest = Static<typeof ListPolicyGenerationsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTagsForResourceRequest',
    description: 'Retrieves a list of tags applied to the specified resource.',
  },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const LocaleSchema = Type.Union(
  [
    Type.Literal('DE'),
    Type.Literal('EN'),
    Type.Literal('ES'),
    Type.Literal('FR'),
    Type.Literal('IT'),
    Type.Literal('JA'),
    Type.Literal('KO'),
    Type.Literal('PT_BR'),
    Type.Literal('ZH_CN'),
    Type.Literal('ZH_TW'),
  ],
  { ref: 'Locale' },
)

export type Locale = Static<typeof LocaleSchema>

export const PolicyDocumentSchema = Type.String({ ref: 'PolicyDocument' })

export type PolicyDocument = Static<typeof PolicyDocumentSchema>

export const PolicyGenerationDetailsSchema = Type.Object(
  {
    principalArn: Type.Intersect([
      PrincipalArnSchema,
      Type.Any({
        description:
          'The ARN of the IAM entity (user or role) for which you are generating a policy.',
      }),
    ]),
  },
  {
    ref: 'PolicyGenerationDetails',
    description: 'Contains the ARN details about the IAM entity for which the policy is generated.',
  },
)

export type PolicyGenerationDetails = Static<typeof PolicyGenerationDetailsSchema>

export const PolicyNameSchema = Type.String({ ref: 'PolicyName' })

export type PolicyName = Static<typeof PolicyNameSchema>

export const PolicyTypeSchema = Type.Union(
  [
    Type.Literal('IDENTITY_POLICY'),
    Type.Literal('RESOURCE_POLICY'),
    Type.Literal('SERVICE_CONTROL_POLICY'),
  ],
  { ref: 'PolicyType' },
)

export type PolicyType = Static<typeof PolicyTypeSchema>

export const RdsDbClusterSnapshotAttributeNameSchema = Type.String({
  ref: 'RdsDbClusterSnapshotAttributeName',
})

export type RdsDbClusterSnapshotAttributeName = Static<
  typeof RdsDbClusterSnapshotAttributeNameSchema
>

export const RdsDbSnapshotAttributeNameSchema = Type.String({ ref: 'RdsDbSnapshotAttributeName' })

export type RdsDbSnapshotAttributeName = Static<typeof RdsDbSnapshotAttributeNameSchema>

export const StartPolicyGenerationRequestSchema = Type.Object(
  {
    policyGenerationDetails: Type.Intersect([
      PolicyGenerationDetailsSchema,
      Type.Any({
        description:
          'Contains the ARN of the IAM entity (user or role) for which you are generating a policy.',
      }),
    ]),
    cloudTrailDetails: Type.Optional(
      Type.Intersect([
        CloudTrailDetailsSchema,
        Type.Any({
          description:
            'A <code>CloudTrailDetails</code> object that contains details about a <code>Trail</code> that you want to analyze to generate policies.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartPolicyGenerationRequest' },
)

export type StartPolicyGenerationRequest = Static<typeof StartPolicyGenerationRequestSchema>

export const StartResourceScanRequestSchema = Type.Object(
  {
    analyzerArn: Type.Intersect([
      AnalyzerArnSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
      }),
    ]),
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The ARN of the resource to scan.' }),
    ]),
    resourceOwnerAccount: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'StartResourceScanRequest',
    description: 'Starts a scan of the policies applied to the specified resource.',
  },
)

export type StartResourceScanRequest = Static<typeof StartResourceScanRequestSchema>

export const TagKeysSchema = Type.Array(StringSchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagsMapSchema,
      Type.Any({ description: 'The tags to add to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest', description: 'Adds a tag to the specified resource.' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {},
  { ref: 'UntagResourceRequest', description: 'Removes a tag from the specified resource.' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateArchiveRuleRequestSchema = Type.Object(
  {
    filter: Type.Intersect([
      FilterCriteriaMapSchema,
      Type.Any({
        description:
          'A filter to match for the rules to update. Only rules that match the filter are updated.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A client token.' })]),
    ),
  },
  { ref: 'UpdateArchiveRuleRequest', description: 'Updates the specified archive rule.' },
)

export type UpdateArchiveRuleRequest = Static<typeof UpdateArchiveRuleRequestSchema>

export const UpdateFindingsRequestSchema = Type.Object(
  {
    analyzerArn: Type.Intersect([
      AnalyzerArnSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
      }),
    ]),
    status: Type.Intersect([
      FindingStatusUpdateSchema,
      Type.Any({
        description:
          'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
      }),
    ]),
    ids: Type.Optional(
      Type.Intersect([
        FindingIdListSchema,
        Type.Any({ description: 'The IDs of the findings to update.' }),
      ]),
    ),
    resourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The ARN of the resource identified in the finding.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A client token.' })]),
    ),
  },
  {
    ref: 'UpdateFindingsRequest',
    description: 'Updates findings with the new values provided in the request.',
  },
)

export type UpdateFindingsRequest = Static<typeof UpdateFindingsRequestSchema>

export const ValidatePolicyResourceTypeSchema = Type.Union(
  [
    Type.Literal('AWS::S3::Bucket'),
    Type.Literal('AWS::S3::AccessPoint'),
    Type.Literal('AWS::S3::MultiRegionAccessPoint'),
    Type.Literal('AWS::S3ObjectLambda::AccessPoint'),
    Type.Literal('AWS::IAM::AssumeRolePolicyDocument'),
  ],
  { ref: 'ValidatePolicyResourceType' },
)

export type ValidatePolicyResourceType = Static<typeof ValidatePolicyResourceTypeSchema>

export const ValidatePolicyRequestSchema = Type.Object(
  {
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({ description: 'The locale to use for localizing the findings.' }),
      ]),
    ),
    policyDocument: Type.Intersect([
      PolicyDocumentSchema,
      Type.Any({ description: 'The JSON policy document to use as the content for the policy.' }),
    ]),
    policyType: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({
        description:
          '<p>The type of policy to validate. Identity policies grant permissions to IAM principals. Identity policies include managed and inline policies for IAM roles, users, and groups. They also include service-control policies (SCPs) that are attached to an Amazon Web Services organization, organizational unit (OU), or an account.</p> <p>Resource policies grant permissions on Amazon Web Services resources. Resource policies include trust policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic input such as identity policy or resource policy or a specific input such as managed policy or Amazon S3 bucket policy. </p>',
      }),
    ]),
    validatePolicyResourceType: Type.Optional(
      Type.Intersect([
        ValidatePolicyResourceTypeSchema,
        Type.Any({
          description:
            '<p>The type of resource to attach to your resource policy. Specify a value for the policy validation resource type only if the policy type is <code>RESOURCE_POLICY</code>. For example, to validate a resource policy to attach to an Amazon S3 bucket, you can choose <code>AWS::S3::Bucket</code> for the policy validation resource type.</p> <p>For resource types not supported as valid values, IAM Access Analyzer runs policy checks that apply to all resource policies. For example, to validate a resource policy to attach to a KMS key, do not specify a value for the policy validation resource type and IAM Access Analyzer will run policy checks that apply to all resource policies.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ValidatePolicyRequest' },
)

export type ValidatePolicyRequest = Static<typeof ValidatePolicyRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
