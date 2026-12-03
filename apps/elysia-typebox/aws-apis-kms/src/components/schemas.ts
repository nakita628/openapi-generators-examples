import { t } from 'elysia'

export const KeyIdTypeSchema = t.String({ minLength: 1, maxLength: 2048 })

export const CancelKeyDeletionResponseSchema = t.Object(
  { KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])) },
  {
    example: {
      KeyId: 'arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
    },
  },
)

export const CancelKeyDeletionRequestSchema = t.Object(
  { KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]) },
  { title: 'CancelKeyDeletionRequest' },
)

export const NotFoundExceptionSchema = t.Unknown()

export const InvalidArnExceptionSchema = t.Unknown()

export const DependencyTimeoutExceptionSchema = t.Unknown()

export const KMSInternalExceptionSchema = t.Unknown()

export const KMSInvalidStateExceptionSchema = t.Unknown()

export const ConnectCustomKeyStoreResponseSchema = t.Object({}, { example: {} })

export const CustomKeyStoreIdTypeSchema = t.String({ minLength: 1, maxLength: 64 })

export const ConnectCustomKeyStoreRequestSchema = t.Object(
  { CustomKeyStoreId: t.Intersect([CustomKeyStoreIdTypeSchema, t.Unknown()]) },
  { title: 'ConnectCustomKeyStoreRequest' },
)

export const CloudHsmClusterNotActiveExceptionSchema = t.Unknown()

export const CustomKeyStoreInvalidStateExceptionSchema = t.Unknown()

export const CustomKeyStoreNotFoundExceptionSchema = t.Unknown()

export const CloudHsmClusterInvalidConfigurationExceptionSchema = t.Unknown()

export const AliasNameTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9:/_-]+$',
  minLength: 1,
  maxLength: 256,
})

export const CreateAliasRequestSchema = t.Object(
  {
    AliasName: t.Intersect([AliasNameTypeSchema, t.Unknown()]),
    TargetKeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
  },
  { title: 'CreateAliasRequest' },
)

export const AlreadyExistsExceptionSchema = t.Unknown()

export const InvalidAliasNameExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const CreateCustomKeyStoreResponseSchema = t.Object(
  { CustomKeyStoreId: t.Optional(t.Intersect([CustomKeyStoreIdTypeSchema, t.Unknown()])) },
  { example: { CustomKeyStoreId: 'cks-987654321abcdef0' } },
)

export const CustomKeyStoreNameTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const CloudHsmClusterIdTypeSchema = t.String({
  pattern: 'cluster-[2-7a-zA-Z]{11,16}',
  minLength: 19,
  maxLength: 24,
})

export const TrustAnchorCertificateTypeSchema = t.String({ minLength: 1, maxLength: 5000 })

export const KeyStorePasswordTypeSchema = t.String({ minLength: 7, maxLength: 32 })

export const CustomKeyStoreTypeSchema = t.UnionEnum(['AWS_CLOUDHSM', 'EXTERNAL_KEY_STORE'], {
  default: undefined,
})

export const XksProxyUriEndpointTypeSchema = t.String({
  pattern: '^https://[a-zA-Z0-9.-]+$',
  minLength: 10,
  maxLength: 128,
})

export const XksProxyUriPathTypeSchema = t.String({
  pattern: '^(/[a-zA-Z0-9\\/_-]+/kms/xks/v\\d{1,2})$|^(/kms/xks/v\\d{1,2})$',
  minLength: 10,
  maxLength: 128,
})

export const XksProxyVpcEndpointServiceNameTypeSchema = t.String({
  pattern: '^com\\.amazonaws\\.vpce\\.([a-z]+-){2,3}\\d+\\.vpce-svc-[0-9a-z]+$',
  minLength: 20,
  maxLength: 64,
})

export const XksProxyAuthenticationAccessKeyIdTypeSchema = t.String({
  pattern: '^[A-Z2-7]+$',
  minLength: 20,
  maxLength: 30,
})

export const XksProxyAuthenticationRawSecretAccessKeyTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9\\/+=]+$',
  minLength: 43,
  maxLength: 64,
})

export const XksProxyAuthenticationCredentialTypeSchema = t.Object(
  {
    AccessKeyId: t.Intersect([XksProxyAuthenticationAccessKeyIdTypeSchema, t.Unknown()]),
    RawSecretAccessKey: t.Intersect([
      XksProxyAuthenticationRawSecretAccessKeyTypeSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      '<p>KMS uses the authentication credential to sign requests that it sends to the external key store proxy (XKS proxy) on your behalf. You establish these credentials on your external key store proxy and report them to KMS.</p> <p>The <code>XksProxyAuthenticationCredential</code> includes two required elements.</p>',
  },
)

export const XksProxyConnectivityTypeSchema = t.UnionEnum(
  ['PUBLIC_ENDPOINT', 'VPC_ENDPOINT_SERVICE'],
  { default: undefined },
)

export const CreateCustomKeyStoreRequestSchema = t.Object(
  {
    CustomKeyStoreName: t.Intersect([CustomKeyStoreNameTypeSchema, t.Unknown()]),
    CloudHsmClusterId: t.Optional(t.Intersect([CloudHsmClusterIdTypeSchema, t.Unknown()])),
    TrustAnchorCertificate: t.Optional(
      t.Intersect([TrustAnchorCertificateTypeSchema, t.Unknown()]),
    ),
    KeyStorePassword: t.Optional(t.Intersect([KeyStorePasswordTypeSchema, t.Unknown()])),
    CustomKeyStoreType: t.Optional(t.Intersect([CustomKeyStoreTypeSchema, t.Unknown()])),
    XksProxyUriEndpoint: t.Optional(t.Intersect([XksProxyUriEndpointTypeSchema, t.Unknown()])),
    XksProxyUriPath: t.Optional(t.Intersect([XksProxyUriPathTypeSchema, t.Unknown()])),
    XksProxyVpcEndpointServiceName: t.Optional(
      t.Intersect([XksProxyVpcEndpointServiceNameTypeSchema, t.Unknown()]),
    ),
    XksProxyAuthenticationCredential: t.Optional(
      t.Intersect([XksProxyAuthenticationCredentialTypeSchema, t.Unknown()]),
    ),
    XksProxyConnectivity: t.Optional(t.Intersect([XksProxyConnectivityTypeSchema, t.Unknown()])),
  },
  { title: 'CreateCustomKeyStoreRequest' },
)

export const CloudHsmClusterInUseExceptionSchema = t.Unknown()

export const CustomKeyStoreNameInUseExceptionSchema = t.Unknown()

export const CloudHsmClusterNotFoundExceptionSchema = t.Unknown()

export const IncorrectTrustAnchorExceptionSchema = t.Unknown()

export const XksProxyUriInUseExceptionSchema = t.Unknown()

export const XksProxyUriEndpointInUseExceptionSchema = t.Unknown()

export const XksProxyUriUnreachableExceptionSchema = t.Unknown()

export const XksProxyIncorrectAuthenticationCredentialExceptionSchema = t.Unknown()

export const XksProxyVpcEndpointServiceInUseExceptionSchema = t.Unknown()

export const XksProxyVpcEndpointServiceNotFoundExceptionSchema = t.Unknown()

export const XksProxyVpcEndpointServiceInvalidConfigurationExceptionSchema = t.Unknown()

export const XksProxyInvalidResponseExceptionSchema = t.Unknown()

export const XksProxyInvalidConfigurationExceptionSchema = t.Unknown()

export const GrantTokenTypeSchema = t.String({ minLength: 1, maxLength: 8192 })

export const GrantIdTypeSchema = t.String({ minLength: 1, maxLength: 128 })

export const CreateGrantResponseSchema = t.Object(
  {
    GrantToken: t.Optional(t.Intersect([GrantTokenTypeSchema, t.Unknown()])),
    GrantId: t.Optional(t.Intersect([GrantIdTypeSchema, t.Unknown()])),
  },
  {
    example: {
      GrantId: '0c237476b39f8bc44e45212e08498fbe3151305030726c0590dd8d3e9f3d6a60',
      GrantToken:
        'AQpAM2RhZTk1MGMyNTk2ZmZmMzEyYWVhOWViN2I1MWM4Mzc0MWFiYjc0ZDE1ODkyNGFlNTIzODZhMzgyZjBlNGY3NiKIAgEBAgB4Pa6VDCWW__MSrqnre1HIN0Grt00ViSSuUjhqOC8OT3YAAADfMIHcBgkqhkiG9w0BBwaggc4wgcsCAQAwgcUGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMmqLyBTAegIn9XlK5AgEQgIGXZQjkBcl1dykDdqZBUQ6L1OfUivQy7JVYO2-ZJP7m6f1g8GzV47HX5phdtONAP7K_HQIflcgpkoCqd_fUnE114mSmiagWkbQ5sqAVV3ov-VeqgrvMe5ZFEWLMSluvBAqdjHEdMIkHMlhlj4ENZbzBfo9Wxk8b8SnwP4kc4gGivedzFXo-dwN8fxjjq_ZZ9JFOj2ijIbj5FyogDCN0drOfi8RORSEuCEmPvjFRMFAwcmwFkN2NPp89amA',
    },
  },
)

export const PrincipalIdTypeSchema = t.String({
  pattern: '^[\\w+=,.@:/-]+$',
  minLength: 1,
  maxLength: 256,
})

export const GrantOperationSchema = t.UnionEnum(
  [
    'Decrypt',
    'Encrypt',
    'GenerateDataKey',
    'GenerateDataKeyWithoutPlaintext',
    'ReEncryptFrom',
    'ReEncryptTo',
    'Sign',
    'Verify',
    'GetPublicKey',
    'CreateGrant',
    'RetireGrant',
    'DescribeKey',
    'GenerateDataKeyPair',
    'GenerateDataKeyPairWithoutPlaintext',
    'GenerateMac',
    'VerifyMac',
  ],
  { default: undefined },
)

export const GrantOperationListSchema = t.Array(GrantOperationSchema)

export const EncryptionContextValueSchema = t.String()

export const EncryptionContextTypeSchema = t.Record(t.String(), EncryptionContextValueSchema)

export const GrantConstraintsSchema = t.Object(
  {
    EncryptionContextSubset: t.Optional(t.Intersect([EncryptionContextTypeSchema, t.Unknown()])),
    EncryptionContextEquals: t.Optional(t.Intersect([EncryptionContextTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Use this structure to allow <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a> in the grant only when the operation request includes the specified <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">encryption context</a>. </p> <p>KMS applies the grant constraints only to cryptographic operations that support an encryption context, that is, all cryptographic operations with a <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-concepts.html#symmetric-cmks">symmetric KMS key</a>. Grant constraints are not applied to operations that do not support an encryption context, such as cryptographic operations with asymmetric KMS keys and management operations, such as <a>DescribeKey</a> or <a>RetireGrant</a>.</p> <important> <p>In a cryptographic operation, the encryption context in the decryption operation must be an exact, case-sensitive match for the keys and values in the encryption context of the encryption operation. Only the order of the pairs can vary.</p> <p>However, in a grant constraint, the key in each key-value pair is not case sensitive, but the value is case sensitive.</p> <p>To avoid confusion, do not use multiple encryption context pairs that differ only by case. To require a fully case-sensitive encryption context, use the <code>kms:EncryptionContext:</code> and <code>kms:EncryptionContextKeys</code> conditions in an IAM or key policy. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/policy-conditions.html#conditions-kms-encryption-context">kms:EncryptionContext:</a> in the <i> <i>Key Management Service Developer Guide</i> </i>.</p> </important>',
  },
)

export const GrantTokenListSchema = t.Array(GrantTokenTypeSchema, { minItems: 0, maxItems: 10 })

export const GrantNameTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9:/_-]+$',
  minLength: 1,
  maxLength: 256,
})

export const NullableBooleanTypeSchema = t.Boolean()

export const CreateGrantRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    GranteePrincipal: t.Intersect([PrincipalIdTypeSchema, t.Unknown()]),
    RetiringPrincipal: t.Optional(t.Intersect([PrincipalIdTypeSchema, t.Unknown()])),
    Operations: t.Intersect([GrantOperationListSchema, t.Unknown()]),
    Constraints: t.Optional(t.Intersect([GrantConstraintsSchema, t.Unknown()])),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GrantNameTypeSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'CreateGrantRequest' },
)

export const DisabledExceptionSchema = t.Unknown()

export const InvalidGrantTokenExceptionSchema = t.Unknown()

export const DryRunOperationExceptionSchema = t.Unknown()

export const AWSAccountIdTypeSchema = t.String()

export const ArnTypeSchema = t.String({ minLength: 20, maxLength: 2048 })

export const DateTypeSchema = t.Date()

export const BooleanTypeSchema = t.Boolean()

export const DescriptionTypeSchema = t.String({ minLength: 0, maxLength: 8192 })

export const KeyUsageTypeSchema = t.UnionEnum(
  ['SIGN_VERIFY', 'ENCRYPT_DECRYPT', 'GENERATE_VERIFY_MAC'],
  { default: undefined },
)

export const KeyStateSchema = t.UnionEnum(
  [
    'Creating',
    'Enabled',
    'Disabled',
    'PendingDeletion',
    'PendingImport',
    'PendingReplicaDeletion',
    'Unavailable',
    'Updating',
  ],
  { default: undefined },
)

export const OriginTypeSchema = t.UnionEnum(
  ['AWS_KMS', 'EXTERNAL', 'AWS_CLOUDHSM', 'EXTERNAL_KEY_STORE'],
  { default: undefined },
)

export const ExpirationModelTypeSchema = t.UnionEnum(
  ['KEY_MATERIAL_EXPIRES', 'KEY_MATERIAL_DOES_NOT_EXPIRE'],
  { default: undefined },
)

export const KeyManagerTypeSchema = t.UnionEnum(['AWS', 'CUSTOMER'], { default: undefined })

export const CustomerMasterKeySpecSchema = t.UnionEnum(
  [
    'RSA_2048',
    'RSA_3072',
    'RSA_4096',
    'ECC_NIST_P256',
    'ECC_NIST_P384',
    'ECC_NIST_P521',
    'ECC_SECG_P256K1',
    'SYMMETRIC_DEFAULT',
    'HMAC_224',
    'HMAC_256',
    'HMAC_384',
    'HMAC_512',
    'SM2',
  ],
  {
    description: 'This enum has been deprecated. Instead, use the KeySpec enum.',
    deprecated: true,
    default: undefined,
  },
)

export const KeySpecSchema = t.UnionEnum(
  [
    'RSA_2048',
    'RSA_3072',
    'RSA_4096',
    'ECC_NIST_P256',
    'ECC_NIST_P384',
    'ECC_NIST_P521',
    'ECC_SECG_P256K1',
    'SYMMETRIC_DEFAULT',
    'HMAC_224',
    'HMAC_256',
    'HMAC_384',
    'HMAC_512',
    'SM2',
  ],
  { default: undefined },
)

export const EncryptionAlgorithmSpecSchema = t.UnionEnum(
  ['SYMMETRIC_DEFAULT', 'RSAES_OAEP_SHA_1', 'RSAES_OAEP_SHA_256', 'SM2PKE'],
  { default: undefined },
)

export const EncryptionAlgorithmSpecListSchema = t.Array(EncryptionAlgorithmSpecSchema)

export const SigningAlgorithmSpecSchema = t.UnionEnum(
  [
    'RSASSA_PSS_SHA_256',
    'RSASSA_PSS_SHA_384',
    'RSASSA_PSS_SHA_512',
    'RSASSA_PKCS1_V1_5_SHA_256',
    'RSASSA_PKCS1_V1_5_SHA_384',
    'RSASSA_PKCS1_V1_5_SHA_512',
    'ECDSA_SHA_256',
    'ECDSA_SHA_384',
    'ECDSA_SHA_512',
    'SM2DSA',
  ],
  { default: undefined },
)

export const SigningAlgorithmSpecListSchema = t.Array(SigningAlgorithmSpecSchema)

export const MultiRegionKeyTypeSchema = t.UnionEnum(['PRIMARY', 'REPLICA'], { default: undefined })

export const RegionTypeSchema = t.String({
  pattern: '^([a-z]+-){2,3}\\d+$',
  minLength: 1,
  maxLength: 32,
})

export const MultiRegionKeySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([RegionTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the primary or replica key in a multi-Region key.' },
)

export const MultiRegionKeyListSchema = t.Array(MultiRegionKeySchema)

export const MultiRegionConfigurationSchema = t.Object(
  {
    MultiRegionKeyType: t.Optional(t.Intersect([MultiRegionKeyTypeSchema, t.Unknown()])),
    PrimaryKey: t.Optional(t.Intersect([MultiRegionKeySchema, t.Unknown()])),
    ReplicaKeys: t.Optional(t.Intersect([MultiRegionKeyListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the configuration of this multi-Region key. This field appears only when the KMS key is a primary or replica of a multi-Region key.</p> <p>For more information about any listed KMS key, use the <a>DescribeKey</a> operation.</p>',
  },
)

export const PendingWindowInDaysTypeSchema = t.Integer({ minimum: 1, maximum: 365 })

export const MacAlgorithmSpecSchema = t.UnionEnum(
  ['HMAC_SHA_224', 'HMAC_SHA_256', 'HMAC_SHA_384', 'HMAC_SHA_512'],
  { default: undefined },
)

export const MacAlgorithmSpecListSchema = t.Array(MacAlgorithmSpecSchema)

export const XksKeyIdTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9-_.]+$',
  minLength: 1,
  maxLength: 128,
})

export const XksKeyConfigurationTypeSchema = t.Object(
  { Id: t.Optional(t.Intersect([XksKeyIdTypeSchema, t.Unknown()])) },
  {
    description:
      '<p>Information about the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html#concept-external-key">external key </a>that is associated with a KMS key in an external key store. </p> <p>This element appears in a <a>CreateKey</a> or <a>DescribeKey</a> response only for a KMS key in an external key store.</p> <p>The <i>external key</i> is a symmetric encryption key that is hosted by an external key manager outside of Amazon Web Services. When you use the KMS key in an external key store in a cryptographic operation, the cryptographic operation is performed in the external key manager using the specified external key. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html#concept-external-key">External key</a> in the <i>Key Management Service Developer Guide</i>.</p>',
  },
)

export const KeyMetadataSchema = t.Object(
  {
    AWSAccountId: t.Optional(t.Intersect([AWSAccountIdTypeSchema, t.Unknown()])),
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    Arn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionTypeSchema, t.Unknown()])),
    KeyUsage: t.Optional(t.Intersect([KeyUsageTypeSchema, t.Unknown()])),
    KeyState: t.Optional(t.Intersect([KeyStateSchema, t.Unknown()])),
    DeletionDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    ValidTo: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Origin: t.Optional(t.Intersect([OriginTypeSchema, t.Unknown()])),
    CustomKeyStoreId: t.Optional(t.Intersect([CustomKeyStoreIdTypeSchema, t.Unknown()])),
    CloudHsmClusterId: t.Optional(t.Intersect([CloudHsmClusterIdTypeSchema, t.Unknown()])),
    ExpirationModel: t.Optional(t.Intersect([ExpirationModelTypeSchema, t.Unknown()])),
    KeyManager: t.Optional(t.Intersect([KeyManagerTypeSchema, t.Unknown()])),
    CustomerMasterKeySpec: t.Optional(t.Intersect([CustomerMasterKeySpecSchema, t.Unknown()])),
    KeySpec: t.Optional(t.Intersect([KeySpecSchema, t.Unknown()])),
    EncryptionAlgorithms: t.Optional(t.Intersect([EncryptionAlgorithmSpecListSchema, t.Unknown()])),
    SigningAlgorithms: t.Optional(t.Intersect([SigningAlgorithmSpecListSchema, t.Unknown()])),
    MultiRegion: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
    MultiRegionConfiguration: t.Optional(
      t.Intersect([MultiRegionConfigurationSchema, t.Unknown()]),
    ),
    PendingDeletionWindowInDays: t.Optional(
      t.Intersect([PendingWindowInDaysTypeSchema, t.Unknown()]),
    ),
    MacAlgorithms: t.Optional(t.Intersect([MacAlgorithmSpecListSchema, t.Unknown()])),
    XksKeyConfiguration: t.Optional(t.Intersect([XksKeyConfigurationTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains metadata about a KMS key.</p> <p>This data type is used as a response element for the <a>CreateKey</a>, <a>DescribeKey</a>, and <a>ReplicateKey</a> operations.</p>',
  },
)

export const CreateKeyResponseSchema = t.Object(
  { KeyMetadata: t.Optional(t.Intersect([KeyMetadataSchema, t.Unknown()])) },
  {
    example: {
      KeyMetadata: {
        AWSAccountId: '111122223333',
        Arn: 'arn:aws:kms:us-east-2:111122223333:key/0987dcba-09fe-87dc-65ba-ab0987654321',
        CreationDate: '2022-02-02T07:48:55-07:00',
        CustomKeyStoreId: 'cks-9876543210fedcba9',
        CustomerMasterKeySpec: 'SYMMETRIC_DEFAULT',
        Description: '',
        Enabled: true,
        EncryptionAlgorithms: ['SYMMETRIC_DEFAULT'],
        KeyId: '0987dcba-09fe-87dc-65ba-ab0987654321',
        KeyManager: 'CUSTOMER',
        KeySpec: 'SYMMETRIC_DEFAULT',
        KeyState: 'Enabled',
        KeyUsage: 'ENCRYPT_DECRYPT',
        MultiRegion: false,
        Origin: 'EXTERNAL_KEY_STORE',
        XksKeyConfiguration: { Id: 'bb8562717f809024' },
      },
    },
  },
)

export const PolicyTypeSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 131072,
})

export const TagKeyTypeSchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueTypeSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    TagKey: t.Intersect([TagKeyTypeSchema, t.Unknown()]),
    TagValue: t.Intersect([TagValueTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A key-value pair. A tag consists of a tag key and a tag value. Tag keys and tag values are both required, but tag values can be empty (null) strings.</p> <important> <p>Do not include confidential or sensitive information in this field. This field may be displayed in plaintext in CloudTrail logs and other output.</p> </important> <p>For information about the rules that apply to tag keys and tag values, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/allocation-tag-restrictions.html">User-Defined Tag Restrictions</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>.</p>',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const CreateKeyRequestSchema = t.Object(
  {
    Policy: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionTypeSchema, t.Unknown()])),
    KeyUsage: t.Optional(t.Intersect([KeyUsageTypeSchema, t.Unknown()])),
    CustomerMasterKeySpec: t.Optional(t.Intersect([CustomerMasterKeySpecSchema, t.Unknown()])),
    KeySpec: t.Optional(t.Intersect([KeySpecSchema, t.Unknown()])),
    Origin: t.Optional(t.Intersect([OriginTypeSchema, t.Unknown()])),
    CustomKeyStoreId: t.Optional(t.Intersect([CustomKeyStoreIdTypeSchema, t.Unknown()])),
    BypassPolicyLockoutSafetyCheck: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    MultiRegion: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
    XksKeyId: t.Optional(t.Intersect([XksKeyIdTypeSchema, t.Unknown()])),
  },
  { title: 'CreateKeyRequest' },
)

export const MalformedPolicyDocumentExceptionSchema = t.Unknown()

export const UnsupportedOperationExceptionSchema = t.Unknown()

export const TagExceptionSchema = t.Unknown()

export const XksKeyInvalidConfigurationExceptionSchema = t.Unknown()

export const XksKeyAlreadyInUseExceptionSchema = t.Unknown()

export const XksKeyNotFoundExceptionSchema = t.Unknown()

export const PlaintextTypeSchema = t.String({ minLength: 1, maxLength: 4096 })

export const CiphertextTypeSchema = t.String({ minLength: 1, maxLength: 6144 })

export const DecryptResponseSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    Plaintext: t.Optional(t.Intersect([PlaintextTypeSchema, t.Unknown()])),
    EncryptionAlgorithm: t.Optional(t.Intersect([EncryptionAlgorithmSpecSchema, t.Unknown()])),
    CiphertextForRecipient: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
  },
  {
    example: {
      CiphertextForRecipient: '<binary data>',
      KeyId: 'arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
      Plaintext: '',
    },
  },
)

export const KeyEncryptionMechanismSchema = t.Literal('RSAES_OAEP_SHA_256')

export const AttestationDocumentTypeSchema = t.String({ minLength: 1, maxLength: 262144 })

export const RecipientInfoSchema = t.Object(
  {
    KeyEncryptionAlgorithm: t.Optional(t.Intersect([KeyEncryptionMechanismSchema, t.Unknown()])),
    AttestationDocument: t.Optional(t.Intersect([AttestationDocumentTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about the party that receives the response from the API operation.</p> <p>This data type is designed to support Amazon Web Services Nitro Enclaves, which lets you create an isolated compute environment in Amazon EC2. For information about the interaction between KMS and Amazon Web Services Nitro Enclaves, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/services-nitro-enclaves.html">How Amazon Web Services Nitro Enclaves uses KMS</a> in the <i>Key Management Service Developer Guide</i>.</p>',
  },
)

export const DecryptRequestSchema = t.Object(
  {
    CiphertextBlob: t.Intersect([CiphertextTypeSchema, t.Unknown()]),
    EncryptionContext: t.Optional(t.Intersect([EncryptionContextTypeSchema, t.Unknown()])),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    EncryptionAlgorithm: t.Optional(t.Intersect([EncryptionAlgorithmSpecSchema, t.Unknown()])),
    Recipient: t.Optional(t.Intersect([RecipientInfoSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'DecryptRequest' },
)

export const InvalidCiphertextExceptionSchema = t.Unknown()

export const KeyUnavailableExceptionSchema = t.Unknown()

export const IncorrectKeyExceptionSchema = t.Unknown()

export const InvalidKeyUsageExceptionSchema = t.Unknown()

export const DeleteAliasRequestSchema = t.Object(
  { AliasName: t.Intersect([AliasNameTypeSchema, t.Unknown()]) },
  { title: 'DeleteAliasRequest' },
)

export const DeleteCustomKeyStoreResponseSchema = t.Object({}, { example: {} })

export const DeleteCustomKeyStoreRequestSchema = t.Object(
  { CustomKeyStoreId: t.Intersect([CustomKeyStoreIdTypeSchema, t.Unknown()]) },
  { title: 'DeleteCustomKeyStoreRequest' },
)

export const CustomKeyStoreHasCMKsExceptionSchema = t.Unknown()

export const DeleteImportedKeyMaterialRequestSchema = t.Object(
  { KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]) },
  { title: 'DeleteImportedKeyMaterialRequest' },
)

export const ConnectionStateTypeSchema = t.UnionEnum(
  ['CONNECTED', 'CONNECTING', 'FAILED', 'DISCONNECTED', 'DISCONNECTING'],
  { default: undefined },
)

export const ConnectionErrorCodeTypeSchema = t.UnionEnum(
  [
    'INVALID_CREDENTIALS',
    'CLUSTER_NOT_FOUND',
    'NETWORK_ERRORS',
    'INTERNAL_ERROR',
    'INSUFFICIENT_CLOUDHSM_HSMS',
    'USER_LOCKED_OUT',
    'USER_NOT_FOUND',
    'USER_LOGGED_IN',
    'SUBNET_NOT_FOUND',
    'INSUFFICIENT_FREE_ADDRESSES_IN_SUBNET',
    'XKS_PROXY_ACCESS_DENIED',
    'XKS_PROXY_NOT_REACHABLE',
    'XKS_VPC_ENDPOINT_SERVICE_NOT_FOUND',
    'XKS_PROXY_INVALID_RESPONSE',
    'XKS_PROXY_INVALID_CONFIGURATION',
    'XKS_VPC_ENDPOINT_SERVICE_INVALID_CONFIGURATION',
    'XKS_PROXY_TIMED_OUT',
    'XKS_PROXY_INVALID_TLS_CONFIGURATION',
  ],
  { default: undefined },
)

export const XksProxyConfigurationTypeSchema = t.Object(
  {
    Connectivity: t.Optional(t.Intersect([XksProxyConnectivityTypeSchema, t.Unknown()])),
    AccessKeyId: t.Optional(
      t.Intersect([XksProxyAuthenticationAccessKeyIdTypeSchema, t.Unknown()]),
    ),
    UriEndpoint: t.Optional(t.Intersect([XksProxyUriEndpointTypeSchema, t.Unknown()])),
    UriPath: t.Optional(t.Intersect([XksProxyUriPathTypeSchema, t.Unknown()])),
    VpcEndpointServiceName: t.Optional(
      t.Intersect([XksProxyVpcEndpointServiceNameTypeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Detailed information about the external key store proxy (XKS proxy). Your external key store proxy translates KMS requests into a format that your external key manager can understand. These fields appear in a <a>DescribeCustomKeyStores</a> response only when the <code>CustomKeyStoreType</code> is <code>EXTERNAL_KEY_STORE</code>.',
  },
)

export const CustomKeyStoresListEntrySchema = t.Object(
  {
    CustomKeyStoreId: t.Optional(t.Intersect([CustomKeyStoreIdTypeSchema, t.Unknown()])),
    CustomKeyStoreName: t.Optional(t.Intersect([CustomKeyStoreNameTypeSchema, t.Unknown()])),
    CloudHsmClusterId: t.Optional(t.Intersect([CloudHsmClusterIdTypeSchema, t.Unknown()])),
    TrustAnchorCertificate: t.Optional(
      t.Intersect([TrustAnchorCertificateTypeSchema, t.Unknown()]),
    ),
    ConnectionState: t.Optional(t.Intersect([ConnectionStateTypeSchema, t.Unknown()])),
    ConnectionErrorCode: t.Optional(t.Intersect([ConnectionErrorCodeTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    CustomKeyStoreType: t.Optional(t.Intersect([CustomKeyStoreTypeSchema, t.Unknown()])),
    XksProxyConfiguration: t.Optional(t.Intersect([XksProxyConfigurationTypeSchema, t.Unknown()])),
  },
  { description: 'Contains information about each custom key store in the custom key store list.' },
)

export const CustomKeyStoresListSchema = t.Array(CustomKeyStoresListEntrySchema)

export const MarkerTypeSchema = t.String({
  pattern: '[\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 1024,
})

export const DescribeCustomKeyStoresResponseSchema = t.Object(
  {
    CustomKeyStores: t.Optional(t.Intersect([CustomKeyStoresListSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    Truncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  {
    example: {
      CustomKeyStores: [
        {
          ConnectionState: 'CONNECTED',
          CreationDate: '1.643057863.842',
          CustomKeyStoreId: 'cks-876543210fedcba98',
          CustomKeyStoreName: 'ExampleVPCExternalKeyStore',
          CustomKeyStoreType: 'EXTERNAL_KEY_STORE',
          XksProxyConfiguration: {
            AccessKeyId: 'ABCDE12345670EXAMPLE',
            Connectivity: 'VPC_ENDPOINT_SERVICE',
            UriEndpoint: 'https://myproxy-private.xks.example.com',
            UriPath: '/example-prefix/kms/xks/v1',
            VpcEndpointServiceName: 'com.amazonaws.vpce.us-east-1.vpce-svc-example1',
          },
        },
      ],
    },
  },
)

export const LimitTypeSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeCustomKeyStoresRequestSchema = t.Object(
  {
    CustomKeyStoreId: t.Optional(t.Intersect([CustomKeyStoreIdTypeSchema, t.Unknown()])),
    CustomKeyStoreName: t.Optional(t.Intersect([CustomKeyStoreNameTypeSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
  },
  { title: 'DescribeCustomKeyStoresRequest' },
)

export const InvalidMarkerExceptionSchema = t.Unknown()

export const DescribeKeyResponseSchema = t.Object(
  { KeyMetadata: t.Optional(t.Intersect([KeyMetadataSchema, t.Unknown()])) },
  {
    example: {
      KeyMetadata: {
        AWSAccountId: '123456789012',
        Arn: 'arn:aws:kms:us-west-2:123456789012:key/1234abcd-12ab-34cd-56ef-1234567890ab',
        CreationDate: 1646160362.664,
        CustomKeyStoreId: 'cks-1234567890abcdef0',
        CustomerMasterKeySpec: 'SYMMETRIC_DEFAULT',
        Description: 'External key store test key',
        Enabled: true,
        EncryptionAlgorithms: ['SYMMETRIC_DEFAULT'],
        KeyId: '1234abcd-12ab-34cd-56ef-1234567890ab',
        KeyManager: 'CUSTOMER',
        KeySpec: 'SYMMETRIC_DEFAULT',
        KeyState: 'Enabled',
        KeyUsage: 'ENCRYPT_DECRYPT',
        MultiRegion: false,
        Origin: 'EXTERNAL_KEY_STORE',
        XksKeyConfiguration: { Id: 'bb8562717f809024' },
      },
    },
  },
)

export const DescribeKeyRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
  },
  { title: 'DescribeKeyRequest' },
)

export const DisableKeyRequestSchema = t.Object(
  { KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]) },
  { title: 'DisableKeyRequest' },
)

export const DisableKeyRotationRequestSchema = t.Object(
  { KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]) },
  { title: 'DisableKeyRotationRequest' },
)

export const DisconnectCustomKeyStoreResponseSchema = t.Object({}, { example: {} })

export const DisconnectCustomKeyStoreRequestSchema = t.Object(
  { CustomKeyStoreId: t.Intersect([CustomKeyStoreIdTypeSchema, t.Unknown()]) },
  { title: 'DisconnectCustomKeyStoreRequest' },
)

export const EnableKeyRequestSchema = t.Object(
  { KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]) },
  { title: 'EnableKeyRequest' },
)

export const EnableKeyRotationRequestSchema = t.Object(
  { KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]) },
  { title: 'EnableKeyRotationRequest' },
)

export const EncryptResponseSchema = t.Object(
  {
    CiphertextBlob: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    EncryptionAlgorithm: t.Optional(t.Intersect([EncryptionAlgorithmSpecSchema, t.Unknown()])),
  },
  {
    example: {
      CiphertextBlob: '<binary data>',
      EncryptionAlgorithm: 'RSAES_OAEP_SHA_256',
      KeyId: 'arn:aws:kms:us-west-2:111122223333:key/0987dcba-09fe-87dc-65ba-ab0987654321',
    },
  },
)

export const EncryptRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    Plaintext: t.Intersect([PlaintextTypeSchema, t.Unknown()]),
    EncryptionContext: t.Optional(t.Intersect([EncryptionContextTypeSchema, t.Unknown()])),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    EncryptionAlgorithm: t.Optional(t.Intersect([EncryptionAlgorithmSpecSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'EncryptRequest' },
)

export const GenerateDataKeyResponseSchema = t.Object(
  {
    CiphertextBlob: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
    Plaintext: t.Optional(t.Intersect([PlaintextTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    CiphertextForRecipient: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
  },
  {
    example: {
      CiphertextBlob: '<binary data>',
      CiphertextForRecipient: '<binary data>',
      KeyId: 'arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
      Plaintext: '',
    },
  },
)

export const NumberOfBytesTypeSchema = t.Integer({ minimum: 1, maximum: 1024 })

export const DataKeySpecSchema = t.UnionEnum(['AES_256', 'AES_128'], { default: undefined })

export const GenerateDataKeyRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    EncryptionContext: t.Optional(t.Intersect([EncryptionContextTypeSchema, t.Unknown()])),
    NumberOfBytes: t.Optional(t.Intersect([NumberOfBytesTypeSchema, t.Unknown()])),
    KeySpec: t.Optional(t.Intersect([DataKeySpecSchema, t.Unknown()])),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    Recipient: t.Optional(t.Intersect([RecipientInfoSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'GenerateDataKeyRequest' },
)

export const PublicKeyTypeSchema = t.String({ minLength: 1, maxLength: 8192 })

export const DataKeyPairSpecSchema = t.UnionEnum(
  [
    'RSA_2048',
    'RSA_3072',
    'RSA_4096',
    'ECC_NIST_P256',
    'ECC_NIST_P384',
    'ECC_NIST_P521',
    'ECC_SECG_P256K1',
    'SM2',
  ],
  { default: undefined },
)

export const GenerateDataKeyPairResponseSchema = t.Object(
  {
    PrivateKeyCiphertextBlob: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
    PrivateKeyPlaintext: t.Optional(t.Intersect([PlaintextTypeSchema, t.Unknown()])),
    PublicKey: t.Optional(t.Intersect([PublicKeyTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    KeyPairSpec: t.Optional(t.Intersect([DataKeyPairSpecSchema, t.Unknown()])),
    CiphertextForRecipient: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
  },
  {
    example: {
      CiphertextForRecipient: '<binary data>',
      KeyId: 'arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
      KeyPairSpec: 'RSA_3072',
      PrivateKeyCiphertextBlob: '<binary data>',
      PrivateKeyPlaintext: '',
      PublicKey: '<binary data>',
    },
  },
)

export const GenerateDataKeyPairRequestSchema = t.Object(
  {
    EncryptionContext: t.Optional(t.Intersect([EncryptionContextTypeSchema, t.Unknown()])),
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    KeyPairSpec: t.Intersect([DataKeyPairSpecSchema, t.Unknown()]),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    Recipient: t.Optional(t.Intersect([RecipientInfoSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'GenerateDataKeyPairRequest' },
)

export const GenerateDataKeyPairWithoutPlaintextResponseSchema = t.Object(
  {
    PrivateKeyCiphertextBlob: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
    PublicKey: t.Optional(t.Intersect([PublicKeyTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    KeyPairSpec: t.Optional(t.Intersect([DataKeyPairSpecSchema, t.Unknown()])),
  },
  {
    example: {
      KeyId: 'arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
      KeyPairSpec: 'ECC_NIST_P521',
      PrivateKeyCiphertextBlob: '<binary data>',
      PublicKey: '<binary data>',
    },
  },
)

export const GenerateDataKeyPairWithoutPlaintextRequestSchema = t.Object(
  {
    EncryptionContext: t.Optional(t.Intersect([EncryptionContextTypeSchema, t.Unknown()])),
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    KeyPairSpec: t.Intersect([DataKeyPairSpecSchema, t.Unknown()]),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'GenerateDataKeyPairWithoutPlaintextRequest' },
)

export const GenerateDataKeyWithoutPlaintextResponseSchema = t.Object(
  {
    CiphertextBlob: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
  },
  {
    example: {
      CiphertextBlob: '<binary data>',
      KeyId: 'arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
    },
  },
)

export const GenerateDataKeyWithoutPlaintextRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    EncryptionContext: t.Optional(t.Intersect([EncryptionContextTypeSchema, t.Unknown()])),
    KeySpec: t.Optional(t.Intersect([DataKeySpecSchema, t.Unknown()])),
    NumberOfBytes: t.Optional(t.Intersect([NumberOfBytesTypeSchema, t.Unknown()])),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'GenerateDataKeyWithoutPlaintextRequest' },
)

export const GenerateMacResponseSchema = t.Object(
  {
    Mac: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
    MacAlgorithm: t.Optional(t.Intersect([MacAlgorithmSpecSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
  },
  {
    example: {
      KeyId: 'arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
      Mac: '<HMAC_TAG>',
      MacAlgorithm: 'HMAC_SHA_384',
    },
  },
)

export const GenerateMacRequestSchema = t.Object(
  {
    Message: t.Intersect([PlaintextTypeSchema, t.Unknown()]),
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    MacAlgorithm: t.Intersect([MacAlgorithmSpecSchema, t.Unknown()]),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'GenerateMacRequest' },
)

export const GenerateRandomResponseSchema = t.Object(
  {
    Plaintext: t.Optional(t.Intersect([PlaintextTypeSchema, t.Unknown()])),
    CiphertextForRecipient: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
  },
  { example: { CiphertextForRecipient: '<binary data>', Plaintext: '' } },
)

export const GenerateRandomRequestSchema = t.Object(
  {
    NumberOfBytes: t.Optional(t.Intersect([NumberOfBytesTypeSchema, t.Unknown()])),
    CustomKeyStoreId: t.Optional(t.Intersect([CustomKeyStoreIdTypeSchema, t.Unknown()])),
    Recipient: t.Optional(t.Intersect([RecipientInfoSchema, t.Unknown()])),
  },
  { title: 'GenerateRandomRequest' },
)

export const GetKeyPolicyResponseSchema = t.Object(
  { Policy: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])) },
  {
    example: {
      Policy:
        '{\n  "Version" : "2012-10-17",\n  "Id" : "key-default-1",\n  "Statement" : [ {\n    "Sid" : "Enable IAM User Permissions",\n    "Effect" : "Allow",\n    "Principal" : {\n      "AWS" : "arn:aws:iam::111122223333:root"\n    },\n    "Action" : "kms:*",\n    "Resource" : "*"\n  } ]\n}',
    },
  },
)

export const PolicyNameTypeSchema = t.String({ pattern: '[\\w]+', minLength: 1, maxLength: 128 })

export const GetKeyPolicyRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
  },
  { title: 'GetKeyPolicyRequest' },
)

export const GetKeyRotationStatusResponseSchema = t.Object(
  { KeyRotationEnabled: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])) },
  { example: { KeyRotationEnabled: true } },
)

export const GetKeyRotationStatusRequestSchema = t.Object(
  { KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]) },
  { title: 'GetKeyRotationStatusRequest' },
)

export const GetParametersForImportResponseSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    ImportToken: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
    PublicKey: t.Optional(t.Intersect([PlaintextTypeSchema, t.Unknown()])),
    ParametersValidTo: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ImportToken: '<binary data>',
      KeyId: 'arn:aws:kms:us-east-2:111122223333:key/2468abcd-12ab-34cd-56ef-1234567890ab',
      ParametersValidTo: '2023-04-02T13:02:02-07:00',
      PublicKey: '<binary data>',
    },
  },
)

export const AlgorithmSpecSchema = t.UnionEnum(
  [
    'RSAES_PKCS1_V1_5',
    'RSAES_OAEP_SHA_1',
    'RSAES_OAEP_SHA_256',
    'RSA_AES_KEY_WRAP_SHA_1',
    'RSA_AES_KEY_WRAP_SHA_256',
  ],
  { default: undefined },
)

export const WrappingKeySpecSchema = t.UnionEnum(['RSA_2048', 'RSA_3072', 'RSA_4096'], {
  default: undefined,
})

export const GetParametersForImportRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    WrappingAlgorithm: t.Intersect([AlgorithmSpecSchema, t.Unknown()]),
    WrappingKeySpec: t.Intersect([WrappingKeySpecSchema, t.Unknown()]),
  },
  { title: 'GetParametersForImportRequest' },
)

export const GetPublicKeyResponseSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    PublicKey: t.Optional(t.Intersect([PublicKeyTypeSchema, t.Unknown()])),
    CustomerMasterKeySpec: t.Optional(t.Intersect([CustomerMasterKeySpecSchema, t.Unknown()])),
    KeySpec: t.Optional(t.Intersect([KeySpecSchema, t.Unknown()])),
    KeyUsage: t.Optional(t.Intersect([KeyUsageTypeSchema, t.Unknown()])),
    EncryptionAlgorithms: t.Optional(t.Intersect([EncryptionAlgorithmSpecListSchema, t.Unknown()])),
    SigningAlgorithms: t.Optional(t.Intersect([SigningAlgorithmSpecListSchema, t.Unknown()])),
  },
  {
    example: {
      CustomerMasterKeySpec: 'RSA_4096',
      EncryptionAlgorithms: ['RSAES_OAEP_SHA_1', 'RSAES_OAEP_SHA_256'],
      KeyId: 'arn:aws:kms:us-west-2:111122223333:key/0987dcba-09fe-87dc-65ba-ab0987654321',
      KeyUsage: 'ENCRYPT_DECRYPT',
      PublicKey: '<binary data>',
    },
  },
)

export const GetPublicKeyRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
  },
  { title: 'GetPublicKeyRequest' },
)

export const ImportKeyMaterialResponseSchema = t.Object({})

export const ImportKeyMaterialRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    ImportToken: t.Intersect([CiphertextTypeSchema, t.Unknown()]),
    EncryptedKeyMaterial: t.Intersect([CiphertextTypeSchema, t.Unknown()]),
    ValidTo: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    ExpirationModel: t.Optional(t.Intersect([ExpirationModelTypeSchema, t.Unknown()])),
  },
  { title: 'ImportKeyMaterialRequest' },
)

export const IncorrectKeyMaterialExceptionSchema = t.Unknown()

export const ExpiredImportTokenExceptionSchema = t.Unknown()

export const InvalidImportTokenExceptionSchema = t.Unknown()

export const AliasListEntrySchema = t.Object(
  {
    AliasName: t.Optional(t.Intersect([AliasNameTypeSchema, t.Unknown()])),
    AliasArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    TargetKeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    LastUpdatedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'Contains information about an alias.' },
)

export const AliasListSchema = t.Array(AliasListEntrySchema)

export const ListAliasesResponseSchema = t.Object(
  {
    Aliases: t.Optional(t.Intersect([AliasListSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    Truncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Aliases: [
        {
          AliasArn: 'arn:aws:kms:us-east-2:111122223333:alias/aws/acm',
          AliasName: 'alias/aws/acm',
          TargetKeyId: 'da03f6f7-d279-427a-9cae-de48d07e5b66',
        },
        {
          AliasArn: 'arn:aws:kms:us-east-2:111122223333:alias/aws/ebs',
          AliasName: 'alias/aws/ebs',
          TargetKeyId: '25a217e7-7170-4b8c-8bf6-045ea5f70e5b',
        },
        {
          AliasArn: 'arn:aws:kms:us-east-2:111122223333:alias/aws/rds',
          AliasName: 'alias/aws/rds',
          TargetKeyId: '7ec3104e-c3f2-4b5c-bf42-bfc4772c6685',
        },
        {
          AliasArn: 'arn:aws:kms:us-east-2:111122223333:alias/aws/redshift',
          AliasName: 'alias/aws/redshift',
          TargetKeyId: '08f7a25a-69e2-4fb5-8f10-393db27326fa',
        },
        {
          AliasArn: 'arn:aws:kms:us-east-2:111122223333:alias/aws/s3',
          AliasName: 'alias/aws/s3',
          TargetKeyId: 'd2b0f1a3-580d-4f79-b836-bc983be8cfa5',
        },
        {
          AliasArn: 'arn:aws:kms:us-east-2:111122223333:alias/example1',
          AliasName: 'alias/example1',
          TargetKeyId: '4da1e216-62d0-46c5-a7c0-5f3a3d2f8046',
        },
        {
          AliasArn: 'arn:aws:kms:us-east-2:111122223333:alias/example2',
          AliasName: 'alias/example2',
          TargetKeyId: 'f32fef59-2cc2-445b-8573-2d73328acbee',
        },
        {
          AliasArn: 'arn:aws:kms:us-east-2:111122223333:alias/example3',
          AliasName: 'alias/example3',
          TargetKeyId: '1374ef38-d34e-4d5f-b2c9-4e0daee38855',
        },
      ],
      Truncated: false,
    },
  },
)

export const ListAliasesRequestSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
  },
  { title: 'ListAliasesRequest' },
)

export const GrantListEntrySchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    GrantId: t.Optional(t.Intersect([GrantIdTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GrantNameTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    GranteePrincipal: t.Optional(t.Intersect([PrincipalIdTypeSchema, t.Unknown()])),
    RetiringPrincipal: t.Optional(t.Intersect([PrincipalIdTypeSchema, t.Unknown()])),
    IssuingAccount: t.Optional(t.Intersect([PrincipalIdTypeSchema, t.Unknown()])),
    Operations: t.Optional(t.Intersect([GrantOperationListSchema, t.Unknown()])),
    Constraints: t.Optional(t.Intersect([GrantConstraintsSchema, t.Unknown()])),
  },
  { description: 'Contains information about a grant.' },
)

export const GrantListSchema = t.Array(GrantListEntrySchema)

export const ListGrantsResponseSchema = t.Object(
  {
    Grants: t.Optional(t.Intersect([GrantListSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    Truncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Grants: [
        {
          CreationDate: '2016-12-07T11:09:35-08:00',
          GrantId: '0c237476b39f8bc44e45212e08498fbe3151305030726c0590dd8d3e9f3d6a60',
          GranteePrincipal: 'arn:aws:iam::111122223333:role/ExampleRole',
          IssuingAccount: 'arn:aws:iam::444455556666:root',
          KeyId: 'arn:aws:kms:us-east-2:444455556666:key/1234abcd-12ab-34cd-56ef-1234567890ab',
          Operations: ['Decrypt', 'Encrypt'],
          RetiringPrincipal: 'arn:aws:iam::111122223333:role/ExampleRole',
        },
      ],
      Truncated: false,
    },
  },
)

export const ListGrantsRequestSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([LimitTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    GrantId: t.Optional(t.Intersect([GrantIdTypeSchema, t.Unknown()])),
    GranteePrincipal: t.Optional(t.Intersect([PrincipalIdTypeSchema, t.Unknown()])),
  },
  { title: 'ListGrantsRequest' },
)

export const InvalidGrantIdExceptionSchema = t.Unknown()

export const PolicyNameListSchema = t.Array(PolicyNameTypeSchema)

export const ListKeyPoliciesResponseSchema = t.Object(
  {
    PolicyNames: t.Optional(t.Intersect([PolicyNameListSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    Truncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { example: { PolicyNames: ['default'], Truncated: false } },
)

export const ListKeyPoliciesRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([LimitTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
  },
  { title: 'ListKeyPoliciesRequest' },
)

export const KeyListEntrySchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    KeyArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
  },
  { description: 'Contains information about each entry in the key list.' },
)

export const KeyListSchema = t.Array(KeyListEntrySchema)

export const ListKeysResponseSchema = t.Object(
  {
    Keys: t.Optional(t.Intersect([KeyListSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    Truncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Keys: [
        {
          KeyArn: 'arn:aws:kms:us-east-2:111122223333:key/0d990263-018e-4e65-a703-eff731de951e',
          KeyId: '0d990263-018e-4e65-a703-eff731de951e',
        },
        {
          KeyArn: 'arn:aws:kms:us-east-2:111122223333:key/144be297-0ae1-44ac-9c8f-93cd8c82f841',
          KeyId: '144be297-0ae1-44ac-9c8f-93cd8c82f841',
        },
        {
          KeyArn: 'arn:aws:kms:us-east-2:111122223333:key/21184251-b765-428e-b852-2c7353e72571',
          KeyId: '21184251-b765-428e-b852-2c7353e72571',
        },
        {
          KeyArn: 'arn:aws:kms:us-east-2:111122223333:key/214fe92f-5b03-4ae1-b350-db2a45dbe10c',
          KeyId: '214fe92f-5b03-4ae1-b350-db2a45dbe10c',
        },
        {
          KeyArn: 'arn:aws:kms:us-east-2:111122223333:key/339963f2-e523-49d3-af24-a0fe752aa458',
          KeyId: '339963f2-e523-49d3-af24-a0fe752aa458',
        },
        {
          KeyArn: 'arn:aws:kms:us-east-2:111122223333:key/b776a44b-df37-4438-9be4-a27494e4271a',
          KeyId: 'b776a44b-df37-4438-9be4-a27494e4271a',
        },
        {
          KeyArn: 'arn:aws:kms:us-east-2:111122223333:key/deaf6c9e-cf2c-46a6-bf6d-0b6d487cffbb',
          KeyId: 'deaf6c9e-cf2c-46a6-bf6d-0b6d487cffbb',
        },
      ],
      Truncated: false,
    },
  },
)

export const ListKeysRequestSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([LimitTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
  },
  { title: 'ListKeysRequest' },
)

export const ListResourceTagsResponseSchema = t.Object(
  {
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    Truncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Tags: [
        { TagKey: 'CostCenter', TagValue: '87654' },
        { TagKey: 'CreatedBy', TagValue: 'ExampleUser' },
        { TagKey: 'Purpose', TagValue: 'Test' },
      ],
      Truncated: false,
    },
  },
)

export const ListResourceTagsRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([LimitTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
  },
  { title: 'ListResourceTagsRequest' },
)

export const ListRetirableGrantsRequestSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([LimitTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    RetiringPrincipal: t.Intersect([PrincipalIdTypeSchema, t.Unknown()]),
  },
  { title: 'ListRetirableGrantsRequest' },
)

export const PutKeyPolicyRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
    Policy: t.Intersect([PolicyTypeSchema, t.Unknown()]),
    BypassPolicyLockoutSafetyCheck: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'PutKeyPolicyRequest' },
)

export const ReEncryptResponseSchema = t.Object(
  {
    CiphertextBlob: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
    SourceKeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    SourceEncryptionAlgorithm: t.Optional(
      t.Intersect([EncryptionAlgorithmSpecSchema, t.Unknown()]),
    ),
    DestinationEncryptionAlgorithm: t.Optional(
      t.Intersect([EncryptionAlgorithmSpecSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      CiphertextBlob: '<binary data>',
      KeyId: 'arn:aws:kms:us-east-2:111122223333:key/0987dcba-09fe-87dc-65ba-ab0987654321',
      SourceKeyId: 'arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
    },
  },
)

export const ReEncryptRequestSchema = t.Object(
  {
    CiphertextBlob: t.Intersect([CiphertextTypeSchema, t.Unknown()]),
    SourceEncryptionContext: t.Optional(t.Intersect([EncryptionContextTypeSchema, t.Unknown()])),
    SourceKeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    DestinationKeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    DestinationEncryptionContext: t.Optional(
      t.Intersect([EncryptionContextTypeSchema, t.Unknown()]),
    ),
    SourceEncryptionAlgorithm: t.Optional(
      t.Intersect([EncryptionAlgorithmSpecSchema, t.Unknown()]),
    ),
    DestinationEncryptionAlgorithm: t.Optional(
      t.Intersect([EncryptionAlgorithmSpecSchema, t.Unknown()]),
    ),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'ReEncryptRequest' },
)

export const ReplicateKeyResponseSchema = t.Object(
  {
    ReplicaKeyMetadata: t.Optional(t.Intersect([KeyMetadataSchema, t.Unknown()])),
    ReplicaPolicy: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])),
    ReplicaTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    example: {
      ReplicaKeyMetadata: {
        AWSAccountId: '111122223333',
        Arn: 'arn:aws:kms:us-west-2:111122223333:key/mrk-1234abcd12ab34cd56ef1234567890ab',
        CreationDate: 1607472987.918,
        CustomerMasterKeySpec: 'SYMMETRIC_DEFAULT',
        Description: '',
        Enabled: true,
        EncryptionAlgorithms: ['SYMMETRIC_DEFAULT'],
        KeyId: 'mrk-1234abcd12ab34cd56ef1234567890ab',
        KeyManager: 'CUSTOMER',
        KeyState: 'Enabled',
        KeyUsage: 'ENCRYPT_DECRYPT',
        MultiRegion: true,
        MultiRegionConfiguration: {
          MultiRegionKeyType: 'REPLICA',
          PrimaryKey: {
            Arn: 'arn:aws:kms:us-east-1:111122223333:key/mrk-1234abcd12ab34cd56ef1234567890ab',
            Region: 'us-east-1',
          },
          ReplicaKeys: [
            {
              Arn: 'arn:aws:kms:us-west-2:111122223333:key/mrk-1234abcd12ab34cd56ef1234567890ab',
              Region: 'us-west-2',
            },
          ],
        },
        Origin: 'AWS_KMS',
      },
      ReplicaPolicy: '{\n  "Version" : "2012-10-17",\n  "Id" : "key-default-1",...}',
      ReplicaTags: [],
    },
  },
)

export const ReplicateKeyRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    ReplicaRegion: t.Intersect([RegionTypeSchema, t.Unknown()]),
    Policy: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])),
    BypassPolicyLockoutSafetyCheck: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'ReplicateKeyRequest' },
)

export const RetireGrantRequestSchema = t.Object(
  {
    GrantToken: t.Optional(t.Intersect([GrantTokenTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    GrantId: t.Optional(t.Intersect([GrantIdTypeSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'RetireGrantRequest' },
)

export const RevokeGrantRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    GrantId: t.Intersect([GrantIdTypeSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'RevokeGrantRequest' },
)

export const ScheduleKeyDeletionResponseSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    DeletionDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    KeyState: t.Optional(t.Intersect([KeyStateSchema, t.Unknown()])),
    PendingWindowInDays: t.Optional(t.Intersect([PendingWindowInDaysTypeSchema, t.Unknown()])),
  },
  {
    example: {
      DeletionDate: '2016-12-17T16:00:00-08:00',
      KeyId: 'arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
    },
  },
)

export const ScheduleKeyDeletionRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    PendingWindowInDays: t.Optional(t.Intersect([PendingWindowInDaysTypeSchema, t.Unknown()])),
  },
  { title: 'ScheduleKeyDeletionRequest' },
)

export const SignResponseSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    Signature: t.Optional(t.Intersect([CiphertextTypeSchema, t.Unknown()])),
    SigningAlgorithm: t.Optional(t.Intersect([SigningAlgorithmSpecSchema, t.Unknown()])),
  },
  {
    example: {
      KeyId: 'arn:aws:kms:us-east-2:111122223333:key/0987dcba-09fe-87dc-65ba-ab0987654321',
      Signature: '<binary data>',
      SigningAlgorithm: 'RSASSA_PKCS1_V1_5_SHA_256',
    },
  },
)

export const MessageTypeSchema = t.UnionEnum(['RAW', 'DIGEST'], { default: undefined })

export const SignRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    Message: t.Intersect([PlaintextTypeSchema, t.Unknown()]),
    MessageType: t.Optional(t.Intersect([MessageTypeSchema, t.Unknown()])),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    SigningAlgorithm: t.Intersect([SigningAlgorithmSpecSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'SignRequest' },
)

export const TagResourceRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TagKeyListSchema = t.Array(TagKeyTypeSchema)

export const UntagResourceRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAliasRequestSchema = t.Object(
  {
    AliasName: t.Intersect([AliasNameTypeSchema, t.Unknown()]),
    TargetKeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateAliasRequest' },
)

export const UpdateCustomKeyStoreResponseSchema = t.Object({}, { example: {} })

export const UpdateCustomKeyStoreRequestSchema = t.Object(
  {
    CustomKeyStoreId: t.Intersect([CustomKeyStoreIdTypeSchema, t.Unknown()]),
    NewCustomKeyStoreName: t.Optional(t.Intersect([CustomKeyStoreNameTypeSchema, t.Unknown()])),
    KeyStorePassword: t.Optional(t.Intersect([KeyStorePasswordTypeSchema, t.Unknown()])),
    CloudHsmClusterId: t.Optional(t.Intersect([CloudHsmClusterIdTypeSchema, t.Unknown()])),
    XksProxyUriEndpoint: t.Optional(t.Intersect([XksProxyUriEndpointTypeSchema, t.Unknown()])),
    XksProxyUriPath: t.Optional(t.Intersect([XksProxyUriPathTypeSchema, t.Unknown()])),
    XksProxyVpcEndpointServiceName: t.Optional(
      t.Intersect([XksProxyVpcEndpointServiceNameTypeSchema, t.Unknown()]),
    ),
    XksProxyAuthenticationCredential: t.Optional(
      t.Intersect([XksProxyAuthenticationCredentialTypeSchema, t.Unknown()]),
    ),
    XksProxyConnectivity: t.Optional(t.Intersect([XksProxyConnectivityTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateCustomKeyStoreRequest' },
)

export const CloudHsmClusterNotRelatedExceptionSchema = t.Unknown()

export const UpdateKeyDescriptionRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    Description: t.Intersect([DescriptionTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateKeyDescriptionRequest' },
)

export const UpdatePrimaryRegionRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    PrimaryRegion: t.Intersect([RegionTypeSchema, t.Unknown()]),
  },
  { title: 'UpdatePrimaryRegionRequest' },
)

export const VerifyResponseSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    SignatureValid: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    SigningAlgorithm: t.Optional(t.Intersect([SigningAlgorithmSpecSchema, t.Unknown()])),
  },
  {
    example: {
      KeyId: 'arn:aws:kms:us-east-2:111122223333:key/0987dcba-09fe-87dc-65ba-ab0987654321',
      SignatureValid: true,
      SigningAlgorithm: 'RSASSA_PSS_SHA_512',
    },
  },
)

export const VerifyRequestSchema = t.Object(
  {
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    Message: t.Intersect([PlaintextTypeSchema, t.Unknown()]),
    MessageType: t.Optional(t.Intersect([MessageTypeSchema, t.Unknown()])),
    Signature: t.Intersect([CiphertextTypeSchema, t.Unknown()]),
    SigningAlgorithm: t.Intersect([SigningAlgorithmSpecSchema, t.Unknown()]),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'VerifyRequest' },
)

export const KMSInvalidSignatureExceptionSchema = t.Unknown()

export const VerifyMacResponseSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([KeyIdTypeSchema, t.Unknown()])),
    MacValid: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    MacAlgorithm: t.Optional(t.Intersect([MacAlgorithmSpecSchema, t.Unknown()])),
  },
  {
    example: {
      KeyId: 'arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
      MacAlgorithm: 'HMAC_SHA_384',
      MacValid: true,
    },
  },
)

export const VerifyMacRequestSchema = t.Object(
  {
    Message: t.Intersect([PlaintextTypeSchema, t.Unknown()]),
    KeyId: t.Intersect([KeyIdTypeSchema, t.Unknown()]),
    MacAlgorithm: t.Intersect([MacAlgorithmSpecSchema, t.Unknown()]),
    Mac: t.Intersect([CiphertextTypeSchema, t.Unknown()]),
    GrantTokens: t.Optional(t.Intersect([GrantTokenListSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([NullableBooleanTypeSchema, t.Unknown()])),
  },
  { title: 'VerifyMacRequest' },
)

export const KMSInvalidMacExceptionSchema = t.Unknown()

export const EncryptionContextKeySchema = t.String()
