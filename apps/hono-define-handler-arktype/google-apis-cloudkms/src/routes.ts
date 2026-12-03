import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AsymmetricDecryptRequestSchema = type({
  'ciphertext?': type('string').describe(
    "Required. The data encrypted with the named CryptoKeyVersion's public key using OAEP.",
  ),
  'ciphertextCrc32c?': type('string').describe(
    'Optional. An optional CRC32C checksum of the AsymmetricDecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received AsymmetricDecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricDecryptRequest.ciphertext) is equal to AsymmetricDecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
}).describe('Request message for KeyManagementService.AsymmetricDecrypt.')

export type AsymmetricDecryptRequest = typeof AsymmetricDecryptRequestSchema.infer

export const AsymmetricDecryptResponseSchema = type({
  'plaintext?': type('string').describe(
    'The decrypted data originally encrypted with the matching public key.',
  ),
  'plaintextCrc32c?': type('string').describe(
    'Integrity verification field. A CRC32C checksum of the returned AsymmetricDecryptResponse.plaintext. An integrity check of AsymmetricDecryptResponse.plaintext can be performed by computing the CRC32C checksum of AsymmetricDecryptResponse.plaintext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe('The ProtectionLevel of the CryptoKeyVersion used in decryption.'),
  'verifiedCiphertextCrc32c?': type('boolean').describe(
    "Integrity verification field. A flag indicating whether AsymmetricDecryptRequest.ciphertext_crc32c was received by KeyManagementService and used for the integrity verification of the ciphertext. A false value of this field indicates either that AsymmetricDecryptRequest.ciphertext_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricDecryptRequest.ciphertext_crc32c but this field is still false, discard the response and perform a limited number of retries.",
  ),
}).describe('Response message for KeyManagementService.AsymmetricDecrypt.')

export type AsymmetricDecryptResponse = typeof AsymmetricDecryptResponseSchema.infer

export const DigestSchema = type({
  'sha256?': type('string').describe('A message digest produced with the SHA-256 algorithm.'),
  'sha384?': type('string').describe('A message digest produced with the SHA-384 algorithm.'),
  'sha512?': type('string').describe('A message digest produced with the SHA-512 algorithm.'),
}).describe('A Digest holds a cryptographic message digest.')

export type Digest = typeof DigestSchema.infer

export const AsymmetricSignRequestSchema = type({
  'data?': type('string').describe(
    "Optional. The data to sign. It can't be supplied if AsymmetricSignRequest.digest is supplied.",
  ),
  'dataCrc32c?': type('string').describe(
    'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.data. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.data) is equal to AsymmetricSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
  'digest?': DigestSchema.describe(
    "Optional. The digest of the data to sign. The digest must be produced with the same digest algorithm as specified by the key version's algorithm. This field may not be supplied if AsymmetricSignRequest.data is supplied.",
  ),
  'digestCrc32c?': type('string').describe(
    'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.digest. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.digest using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.digest) is equal to AsymmetricSignRequest.digest_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
}).describe('Request message for KeyManagementService.AsymmetricSign.')

export type AsymmetricSignRequest = typeof AsymmetricSignRequestSchema.infer

export const AsymmetricSignResponseSchema = type({
  'name?': type('string').describe(
    'The resource name of the CryptoKeyVersion used for signing. Check this field to verify that the intended resource was used for signing.',
  ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe('The ProtectionLevel of the CryptoKeyVersion used for signing.'),
  'signature?': type('string').describe('The created signature.'),
  'signatureCrc32c?': type('string').describe(
    'Integrity verification field. A CRC32C checksum of the returned AsymmetricSignResponse.signature. An integrity check of AsymmetricSignResponse.signature can be performed by computing the CRC32C checksum of AsymmetricSignResponse.signature and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
  'verifiedDataCrc32c?': type('boolean').describe(
    "Integrity verification field. A flag indicating whether AsymmetricSignRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that AsymmetricSignRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricSignRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
  ),
  'verifiedDigestCrc32c?': type('boolean').describe(
    "Integrity verification field. A flag indicating whether AsymmetricSignRequest.digest_crc32c was received by KeyManagementService and used for the integrity verification of the digest. A false value of this field indicates either that AsymmetricSignRequest.digest_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricSignRequest.digest_crc32c but this field is still false, discard the response and perform a limited number of retries.",
  ),
}).describe('Response message for KeyManagementService.AsymmetricSign.')

export type AsymmetricSignResponse = typeof AsymmetricSignResponseSchema.infer

export const AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type AuditLogConfig = typeof AuditLogConfigSchema.infer

export const AuditConfigSchema = type({
  'auditLogConfigs?': type(AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type AuditConfig = typeof AuditConfigSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const CertificateSchema = type({
  'issuer?': type('string').describe(
    'Output only. The issuer distinguished name in RFC 2253 format. Only present if parsed is true.',
  ),
  'notAfterTime?': type('string').describe(
    'Output only. The certificate is not valid after this time. Only present if parsed is true.',
  ),
  'notBeforeTime?': type('string').describe(
    'Output only. The certificate is not valid before this time. Only present if parsed is true.',
  ),
  'parsed?': type('boolean').describe(
    'Output only. True if the certificate was parsed successfully.',
  ),
  'rawDer?': type('string').describe('Required. The raw certificate bytes in DER format.'),
  'serialNumber?': type('string').describe(
    'Output only. The certificate serial number as a hex string. Only present if parsed is true.',
  ),
  'sha256Fingerprint?': type('string').describe(
    'Output only. The SHA-256 certificate fingerprint as a hex string. Only present if parsed is true.',
  ),
  'subject?': type('string').describe(
    'Output only. The subject distinguished name in RFC 2253 format. Only present if parsed is true.',
  ),
  'subjectAlternativeDnsNames?': type('string[]').describe(
    'Output only. The subject Alternative DNS names. Only present if parsed is true.',
  ),
}).describe(
  'A Certificate represents an X.509 certificate used to authenticate HTTPS connections to EKM replicas.',
)

export type Certificate = typeof CertificateSchema.infer

export const CertificateChainsSchema = type({
  'caviumCerts?': type('string[]').describe(
    'Cavium certificate chain corresponding to the attestation.',
  ),
  'googleCardCerts?': type('string[]').describe(
    'Google card certificate chain corresponding to the attestation.',
  ),
  'googlePartitionCerts?': type('string[]').describe(
    'Google partition certificate chain corresponding to the attestation.',
  ),
}).describe(
  'Certificate chains needed to verify the attestation. Certificates in chains are PEM-encoded and are ordered based on https://tools.ietf.org/html/rfc5246#section-7.4.2.',
)

export type CertificateChains = typeof CertificateChainsSchema.infer

export const KeyOperationAttestationSchema = type({
  'certChains?': CertificateChainsSchema.describe(
    'Output only. The certificate chains needed to validate the attestation',
  ),
  'content?': type('string').describe(
    'Output only. The attestation data provided by the HSM when the key operation was performed.',
  ),
  'format?': type(
    "'ATTESTATION_FORMAT_UNSPECIFIED' | 'CAVIUM_V1_COMPRESSED' | 'CAVIUM_V2_COMPRESSED'",
  ).describe('Output only. The format of the attestation data.'),
}).describe(
  'Contains an HSM-generated attestation about a key operation. For more information, see [Verifying attestations] (https://cloud.google.com/kms/docs/attest-key).',
)

export type KeyOperationAttestation = typeof KeyOperationAttestationSchema.infer

export const ExternalProtectionLevelOptionsSchema = type({
  'ekmConnectionKeyPath?': type('string').describe(
    'The path to the external key material on the EKM when using EkmConnection e.g., "v0/my/key". Set this field instead of external_key_uri when using an EkmConnection.',
  ),
  'externalKeyUri?': type('string').describe(
    'The URI for an external resource that this CryptoKeyVersion represents.',
  ),
}).describe(
  'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
)

export type ExternalProtectionLevelOptions = typeof ExternalProtectionLevelOptionsSchema.infer

export const CryptoKeyVersionSchema = type({
  'algorithm?': type
    .enumerated(
      'CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED',
      'GOOGLE_SYMMETRIC_ENCRYPTION',
      'RSA_SIGN_PSS_2048_SHA256',
      'RSA_SIGN_PSS_3072_SHA256',
      'RSA_SIGN_PSS_4096_SHA256',
      'RSA_SIGN_PSS_4096_SHA512',
      'RSA_SIGN_PKCS1_2048_SHA256',
      'RSA_SIGN_PKCS1_3072_SHA256',
      'RSA_SIGN_PKCS1_4096_SHA256',
      'RSA_SIGN_PKCS1_4096_SHA512',
      'RSA_SIGN_RAW_PKCS1_2048',
      'RSA_SIGN_RAW_PKCS1_3072',
      'RSA_SIGN_RAW_PKCS1_4096',
      'RSA_DECRYPT_OAEP_2048_SHA256',
      'RSA_DECRYPT_OAEP_3072_SHA256',
      'RSA_DECRYPT_OAEP_4096_SHA256',
      'RSA_DECRYPT_OAEP_4096_SHA512',
      'RSA_DECRYPT_OAEP_2048_SHA1',
      'RSA_DECRYPT_OAEP_3072_SHA1',
      'RSA_DECRYPT_OAEP_4096_SHA1',
      'EC_SIGN_P256_SHA256',
      'EC_SIGN_P384_SHA384',
      'EC_SIGN_SECP256K1_SHA256',
      'HMAC_SHA256',
      'HMAC_SHA1',
      'HMAC_SHA384',
      'HMAC_SHA512',
      'HMAC_SHA224',
      'EXTERNAL_SYMMETRIC_ENCRYPTION',
    )
    .describe('Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.'),
  'attestation?': KeyOperationAttestationSchema.describe(
    'Output only. Statement that was generated and signed by the HSM at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only provided for key versions with protection_level HSM.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time at which this CryptoKeyVersion was created.',
  ),
  'destroyEventTime?': type('string').describe(
    "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
  ),
  'destroyTime?': type('string').describe(
    "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
  ),
  'externalDestructionFailureReason?': type('string').describe(
    'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
  ),
  'externalProtectionLevelOptions?': ExternalProtectionLevelOptionsSchema.describe(
    'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
  ),
  'generateTime?': type('string').describe(
    "Output only. The time this CryptoKeyVersion's key material was generated.",
  ),
  'generationFailureReason?': type('string').describe(
    'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
  ),
  'importFailureReason?': type('string').describe(
    'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
  ),
  'importJob?': type('string').describe(
    'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
  ),
  'importTime?': type('string').describe(
    "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
  ),
  'name?': type('string').describe(
    'Output only. The resource name for this CryptoKeyVersion in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.',
  ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe(
    'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
  ),
  'reimportEligible?': type('boolean').describe(
    'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
  ),
  'state?': type(
    "'CRYPTO_KEY_VERSION_STATE_UNSPECIFIED' | 'PENDING_GENERATION' | 'ENABLED' | 'DISABLED' | 'DESTROYED' | 'DESTROY_SCHEDULED' | 'PENDING_IMPORT' | 'IMPORT_FAILED' | 'GENERATION_FAILED' | 'PENDING_EXTERNAL_DESTRUCTION' | 'EXTERNAL_DESTRUCTION_FAILED'",
  ).describe('The current state of the CryptoKeyVersion.'),
}).describe(
  'A CryptoKeyVersion represents an individual cryptographic key, and the associated key material. An ENABLED version can be used for cryptographic operations. For security reasons, the raw cryptographic key material represented by a CryptoKeyVersion can never be viewed or exported. It can only be used to encrypt, decrypt, or sign data when an authorized user or application invokes Cloud KMS.',
)

export type CryptoKeyVersion = typeof CryptoKeyVersionSchema.infer

export const CryptoKeyVersionTemplateSchema = type({
  'algorithm?': type
    .enumerated(
      'CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED',
      'GOOGLE_SYMMETRIC_ENCRYPTION',
      'RSA_SIGN_PSS_2048_SHA256',
      'RSA_SIGN_PSS_3072_SHA256',
      'RSA_SIGN_PSS_4096_SHA256',
      'RSA_SIGN_PSS_4096_SHA512',
      'RSA_SIGN_PKCS1_2048_SHA256',
      'RSA_SIGN_PKCS1_3072_SHA256',
      'RSA_SIGN_PKCS1_4096_SHA256',
      'RSA_SIGN_PKCS1_4096_SHA512',
      'RSA_SIGN_RAW_PKCS1_2048',
      'RSA_SIGN_RAW_PKCS1_3072',
      'RSA_SIGN_RAW_PKCS1_4096',
      'RSA_DECRYPT_OAEP_2048_SHA256',
      'RSA_DECRYPT_OAEP_3072_SHA256',
      'RSA_DECRYPT_OAEP_4096_SHA256',
      'RSA_DECRYPT_OAEP_4096_SHA512',
      'RSA_DECRYPT_OAEP_2048_SHA1',
      'RSA_DECRYPT_OAEP_3072_SHA1',
      'RSA_DECRYPT_OAEP_4096_SHA1',
      'EC_SIGN_P256_SHA256',
      'EC_SIGN_P384_SHA384',
      'EC_SIGN_SECP256K1_SHA256',
      'HMAC_SHA256',
      'HMAC_SHA1',
      'HMAC_SHA384',
      'HMAC_SHA512',
      'HMAC_SHA224',
      'EXTERNAL_SYMMETRIC_ENCRYPTION',
    )
    .describe(
      'Required. Algorithm to use when creating a CryptoKeyVersion based on this template. For backwards compatibility, GOOGLE_SYMMETRIC_ENCRYPTION is implied if both this field is omitted and CryptoKey.purpose is ENCRYPT_DECRYPT.',
    ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe(
    'ProtectionLevel to use when creating a CryptoKeyVersion based on this template. Immutable. Defaults to SOFTWARE.',
  ),
}).describe(
  'A CryptoKeyVersionTemplate specifies the properties to use when creating a new CryptoKeyVersion, either manually with CreateCryptoKeyVersion or automatically as a result of auto-rotation.',
)

export type CryptoKeyVersionTemplate = typeof CryptoKeyVersionTemplateSchema.infer

export const CryptoKeySchema = type({
  'createTime?': type('string').describe(
    'Output only. The time at which this CryptoKey was created.',
  ),
  'cryptoKeyBackend?': type('string').describe(
    'Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.',
  ),
  'destroyScheduledDuration?': type('string').describe(
    'Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 24 hours.',
  ),
  'importOnly?': type('boolean').describe(
    'Immutable. Whether this key may contain imported versions only.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).',
  ),
  'name?': type('string').describe(
    'Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.',
  ),
  'nextRotationTime?': type('string').describe(
    'At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
  ),
  'primary?': CryptoKeyVersionSchema.describe(
    'Output only. A copy of the "primary" CryptoKeyVersion that will be used by Encrypt when this CryptoKey is given in EncryptRequest.name. The CryptoKey\'s primary version can be updated via UpdateCryptoKeyPrimaryVersion. Keys with purpose ENCRYPT_DECRYPT may have a primary. For other keys, this field will be omitted.',
  ),
  'purpose?': type(
    "'CRYPTO_KEY_PURPOSE_UNSPECIFIED' | 'ENCRYPT_DECRYPT' | 'ASYMMETRIC_SIGN' | 'ASYMMETRIC_DECRYPT' | 'MAC'",
  ).describe('Immutable. The immutable purpose of this CryptoKey.'),
  'rotationPeriod?': type('string').describe(
    'next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
  ),
  'versionTemplate?': CryptoKeyVersionTemplateSchema.describe(
    'A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template.',
  ),
}).describe(
  'A CryptoKey represents a logical key that can be used for cryptographic operations. A CryptoKey is made up of zero or more versions, which represent the actual key material used in cryptographic operations.',
)

export type CryptoKey = typeof CryptoKeySchema.infer

export const DecryptRequestSchema = type({
  'additionalAuthenticatedData?': type('string').describe(
    'Optional. Optional data that must match the data originally supplied in EncryptRequest.additional_authenticated_data.',
  ),
  'additionalAuthenticatedDataCrc32c?': type('string').describe(
    'Optional. An optional CRC32C checksum of the DecryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.additional_authenticated_data) is equal to DecryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
  'ciphertext?': type('string').describe(
    'Required. The encrypted data originally returned in EncryptResponse.ciphertext.',
  ),
  'ciphertextCrc32c?': type('string').describe(
    'Optional. An optional CRC32C checksum of the DecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.ciphertext) is equal to DecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
}).describe('Request message for KeyManagementService.Decrypt.')

export type DecryptRequest = typeof DecryptRequestSchema.infer

export const DecryptResponseSchema = type({
  'plaintext?': type('string').describe(
    'The decrypted data originally supplied in EncryptRequest.plaintext.',
  ),
  'plaintextCrc32c?': type('string').describe(
    'Integrity verification field. A CRC32C checksum of the returned DecryptResponse.plaintext. An integrity check of DecryptResponse.plaintext can be performed by computing the CRC32C checksum of DecryptResponse.plaintext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: receiving this response message indicates that KeyManagementService is able to successfully decrypt the ciphertext. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe('The ProtectionLevel of the CryptoKeyVersion used in decryption.'),
  'usedPrimary?': type('boolean').describe(
    'Whether the Decryption was performed using the primary key version.',
  ),
}).describe('Response message for KeyManagementService.Decrypt.')

export type DecryptResponse = typeof DecryptResponseSchema.infer

export const DestroyCryptoKeyVersionRequestSchema = type({}).describe(
  'Request message for KeyManagementService.DestroyCryptoKeyVersion.',
)

export type DestroyCryptoKeyVersionRequest = typeof DestroyCryptoKeyVersionRequestSchema.infer

export const EkmConfigSchema = type({
  'defaultEkmConnection?': type('string').describe(
    'Optional. Resource name of the default EkmConnection. Setting this field to the empty string removes the default.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name for the EkmConfig in the format `projects/*/locations/*/ekmConfig`.',
  ),
}).describe(
  'An EkmConfig is a singleton resource that represents configuration parameters that apply to all CryptoKeys and CryptoKeyVersions with a ProtectionLevel of EXTERNAL_VPC in a given project and location.',
)

export type EkmConfig = typeof EkmConfigSchema.infer

export const ServiceResolverSchema = type({
  'endpointFilter?': type('string').describe(
    'Optional. The filter applied to the endpoints of the resolved service. If no filter is specified, all endpoints will be considered. An endpoint will be chosen arbitrarily from the filtered list for each request. For endpoint filter syntax and examples, see https://cloud.google.com/service-directory/docs/reference/rpc/google.cloud.servicedirectory.v1#resolveservicerequest.',
  ),
  'hostname?': type('string').describe(
    'Required. The hostname of the EKM replica used at TLS and HTTP layers.',
  ),
  'serverCertificates?': type(CertificateSchema)
    .array()
    .describe(
      'Required. A list of leaf server certificates used to authenticate HTTPS connections to the EKM replica. Currently, a maximum of 10 Certificate is supported.',
    ),
  'serviceDirectoryService?': type('string').describe(
    'Required. The resource name of the Service Directory service pointing to an EKM replica, in the format `projects/*/locations/*/namespaces/*/services/*`.',
  ),
}).describe(
  'A ServiceResolver represents an EKM replica that can be reached within an EkmConnection.',
)

export type ServiceResolver = typeof ServiceResolverSchema.infer

export const EkmConnectionSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time at which the EkmConnection was created.',
  ),
  'cryptoSpacePath?': type('string').describe(
    'Optional. Identifies the EKM Crypto Space that this EkmConnection maps to. Note: This field is required if KeyManagementMode is CLOUD_KMS.',
  ),
  'etag?': type('string').describe('Optional. Etag of the currently stored EkmConnection.'),
  'keyManagementMode?': type("'KEY_MANAGEMENT_MODE_UNSPECIFIED' | 'MANUAL' | 'CLOUD_KMS'").describe(
    'Optional. Describes who can perform control plane operations on the EKM. If unset, this defaults to MANUAL.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name for the EkmConnection in the format `projects/*/locations/*/ekmConnections/*`.',
  ),
  'serviceResolvers?': type(ServiceResolverSchema)
    .array()
    .describe(
      'A list of ServiceResolvers where the EKM can be reached. There should be one ServiceResolver per EKM replica. Currently, only a single ServiceResolver is supported.',
    ),
}).describe(
  'An EkmConnection represents an individual EKM connection. It can be used for creating CryptoKeys and CryptoKeyVersions with a ProtectionLevel of EXTERNAL_VPC, as well as performing cryptographic operations using keys created within the EkmConnection.',
)

export type EkmConnection = typeof EkmConnectionSchema.infer

export const EncryptRequestSchema = type({
  'additionalAuthenticatedData?': type('string').describe(
    "Optional. Optional data that, if specified, must also be provided during decryption through DecryptRequest.additional_authenticated_data. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys the AAD must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
  ),
  'additionalAuthenticatedDataCrc32c?': type('string').describe(
    'Optional. An optional CRC32C checksum of the EncryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.additional_authenticated_data) is equal to EncryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
  'plaintext?': type('string').describe(
    "Required. The data to encrypt. Must be no larger than 64KiB. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys, the plaintext must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
  ),
  'plaintextCrc32c?': type('string').describe(
    'Optional. An optional CRC32C checksum of the EncryptRequest.plaintext. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.plaintext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.plaintext) is equal to EncryptRequest.plaintext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
}).describe('Request message for KeyManagementService.Encrypt.')

export type EncryptRequest = typeof EncryptRequestSchema.infer

export const EncryptResponseSchema = type({
  'ciphertext?': type('string').describe('The encrypted data.'),
  'ciphertextCrc32c?': type('string').describe(
    'Integrity verification field. A CRC32C checksum of the returned EncryptResponse.ciphertext. An integrity check of EncryptResponse.ciphertext can be performed by computing the CRC32C checksum of EncryptResponse.ciphertext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
  'name?': type('string').describe(
    'The resource name of the CryptoKeyVersion used in encryption. Check this field to verify that the intended resource was used for encryption.',
  ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe('The ProtectionLevel of the CryptoKeyVersion used in encryption.'),
  'verifiedAdditionalAuthenticatedDataCrc32c?': type('boolean').describe(
    "Integrity verification field. A flag indicating whether EncryptRequest.additional_authenticated_data_crc32c was received by KeyManagementService and used for the integrity verification of the AAD. A false value of this field indicates either that EncryptRequest.additional_authenticated_data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set EncryptRequest.additional_authenticated_data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
  ),
  'verifiedPlaintextCrc32c?': type('boolean').describe(
    "Integrity verification field. A flag indicating whether EncryptRequest.plaintext_crc32c was received by KeyManagementService and used for the integrity verification of the plaintext. A false value of this field indicates either that EncryptRequest.plaintext_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set EncryptRequest.plaintext_crc32c but this field is still false, discard the response and perform a limited number of retries.",
  ),
}).describe('Response message for KeyManagementService.Encrypt.')

export type EncryptResponse = typeof EncryptResponseSchema.infer

export const GenerateRandomBytesRequestSchema = type({
  'lengthBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length in bytes of the amount of randomness to retrieve. Minimum 8 bytes, maximum 1024 bytes.',
  ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe(
    'The ProtectionLevel to use when generating the random data. Currently, only HSM protection level is supported.',
  ),
}).describe('Request message for KeyManagementService.GenerateRandomBytes.')

export type GenerateRandomBytesRequest = typeof GenerateRandomBytesRequestSchema.infer

export const GenerateRandomBytesResponseSchema = type({
  'data?': type('string').describe('The generated data.'),
  'dataCrc32c?': type('string').describe(
    'Integrity verification field. A CRC32C checksum of the returned GenerateRandomBytesResponse.data. An integrity check of GenerateRandomBytesResponse.data can be performed by computing the CRC32C checksum of GenerateRandomBytesResponse.data and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
}).describe('Response message for KeyManagementService.GenerateRandomBytes.')

export type GenerateRandomBytesResponse = typeof GenerateRandomBytesResponseSchema.infer

export const ImportCryptoKeyVersionRequestSchema = type({
  'algorithm?': type
    .enumerated(
      'CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED',
      'GOOGLE_SYMMETRIC_ENCRYPTION',
      'RSA_SIGN_PSS_2048_SHA256',
      'RSA_SIGN_PSS_3072_SHA256',
      'RSA_SIGN_PSS_4096_SHA256',
      'RSA_SIGN_PSS_4096_SHA512',
      'RSA_SIGN_PKCS1_2048_SHA256',
      'RSA_SIGN_PKCS1_3072_SHA256',
      'RSA_SIGN_PKCS1_4096_SHA256',
      'RSA_SIGN_PKCS1_4096_SHA512',
      'RSA_SIGN_RAW_PKCS1_2048',
      'RSA_SIGN_RAW_PKCS1_3072',
      'RSA_SIGN_RAW_PKCS1_4096',
      'RSA_DECRYPT_OAEP_2048_SHA256',
      'RSA_DECRYPT_OAEP_3072_SHA256',
      'RSA_DECRYPT_OAEP_4096_SHA256',
      'RSA_DECRYPT_OAEP_4096_SHA512',
      'RSA_DECRYPT_OAEP_2048_SHA1',
      'RSA_DECRYPT_OAEP_3072_SHA1',
      'RSA_DECRYPT_OAEP_4096_SHA1',
      'EC_SIGN_P256_SHA256',
      'EC_SIGN_P384_SHA384',
      'EC_SIGN_SECP256K1_SHA256',
      'HMAC_SHA256',
      'HMAC_SHA1',
      'HMAC_SHA384',
      'HMAC_SHA512',
      'HMAC_SHA224',
      'EXTERNAL_SYMMETRIC_ENCRYPTION',
    )
    .describe(
      'Required. The algorithm of the key being imported. This does not need to match the version_template of the CryptoKey this version imports into.',
    ),
  'cryptoKeyVersion?': type('string').describe(
    'Optional. The optional name of an existing CryptoKeyVersion to target for an import operation. If this field is not present, a new CryptoKeyVersion containing the supplied key material is created. If this field is present, the supplied key material is imported into the existing CryptoKeyVersion. To import into an existing CryptoKeyVersion, the CryptoKeyVersion must be a child of ImportCryptoKeyVersionRequest.parent, have been previously created via ImportCryptoKeyVersion, and be in DESTROYED or IMPORT_FAILED state. The key material and algorithm must match the previous CryptoKeyVersion exactly if the CryptoKeyVersion has ever contained key material.',
  ),
  'importJob?': type('string').describe(
    'Required. The name of the ImportJob that was used to wrap this key material.',
  ),
  'rsaAesWrappedKey?': type('string').describe(
    'Optional. This field has the same meaning as wrapped_key. Prefer to use that field in new work. Either that field or this field (but not both) must be specified.',
  ),
  'wrappedKey?': type('string').describe(
    'Optional. The wrapped key material to import. Before wrapping, key material must be formatted. If importing symmetric key material, the expected key material format is plain bytes. If importing asymmetric key material, the expected key material format is PKCS#8-encoded DER (the PrivateKeyInfo structure from RFC 5208). When wrapping with import methods (RSA_OAEP_3072_SHA1_AES_256 or RSA_OAEP_4096_SHA1_AES_256 or RSA_OAEP_3072_SHA256_AES_256 or RSA_OAEP_4096_SHA256_AES_256), this field must contain the concatenation of: 1. An ephemeral AES-256 wrapping key wrapped with the public_key using RSAES-OAEP with SHA-1/SHA-256, MGF1 with SHA-1/SHA-256, and an empty label. 2. The formatted key to be imported, wrapped with the ephemeral AES-256 key using AES-KWP (RFC 5649). This format is the same as the format produced by PKCS#11 mechanism CKM_RSA_AES_KEY_WRAP. When wrapping with import methods (RSA_OAEP_3072_SHA256 or RSA_OAEP_4096_SHA256), this field must contain the formatted key to be imported, wrapped with the public_key using RSAES-OAEP with SHA-256, MGF1 with SHA-256, and an empty label.',
  ),
}).describe('Request message for KeyManagementService.ImportCryptoKeyVersion.')

export type ImportCryptoKeyVersionRequest = typeof ImportCryptoKeyVersionRequestSchema.infer

export const WrappingPublicKeySchema = type({
  'pem?': type('string').describe(
    'The public key, encoded in PEM format. For more information, see the [RFC 7468](https://tools.ietf.org/html/rfc7468) sections for [General Considerations](https://tools.ietf.org/html/rfc7468#section-2) and [Textual Encoding of Subject Public Key Info] (https://tools.ietf.org/html/rfc7468#section-13).',
  ),
}).describe(
  'The public key component of the wrapping key. For details of the type of key this public key corresponds to, see the ImportMethod.',
)

export type WrappingPublicKey = typeof WrappingPublicKeySchema.infer

export const ImportJobSchema = type({
  'attestation?': KeyOperationAttestationSchema.describe(
    'Output only. Statement that was generated and signed by the key creator (for example, an HSM) at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only present if the chosen ImportMethod is one with a protection level of HSM.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time at which this ImportJob was created.',
  ),
  'expireEventTime?': type('string').describe(
    'Output only. The time this ImportJob expired. Only present if state is EXPIRED.',
  ),
  'expireTime?': type('string').describe(
    'Output only. The time at which this ImportJob is scheduled for expiration and can no longer be used to import key material.',
  ),
  'generateTime?': type('string').describe(
    "Output only. The time this ImportJob's key material was generated.",
  ),
  'importMethod?': type(
    "'IMPORT_METHOD_UNSPECIFIED' | 'RSA_OAEP_3072_SHA1_AES_256' | 'RSA_OAEP_4096_SHA1_AES_256' | 'RSA_OAEP_3072_SHA256_AES_256' | 'RSA_OAEP_4096_SHA256_AES_256' | 'RSA_OAEP_3072_SHA256' | 'RSA_OAEP_4096_SHA256'",
  ).describe('Required. Immutable. The wrapping method to be used for incoming key material.'),
  'name?': type('string').describe(
    'Output only. The resource name for this ImportJob in the format `projects/*/locations/*/keyRings/*/importJobs/*`.',
  ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe(
    'Required. Immutable. The protection level of the ImportJob. This must match the protection_level of the version_template on the CryptoKey you attempt to import into.',
  ),
  'publicKey?': WrappingPublicKeySchema.describe(
    'Output only. The public key with which to wrap key material prior to import. Only returned if state is ACTIVE.',
  ),
  'state?': type(
    "'IMPORT_JOB_STATE_UNSPECIFIED' | 'PENDING_GENERATION' | 'ACTIVE' | 'EXPIRED'",
  ).describe('Output only. The current state of the ImportJob, indicating if it can be used.'),
}).describe(
  'An ImportJob can be used to create CryptoKeys and CryptoKeyVersions using pre-existing key material, generated outside of Cloud KMS. When an ImportJob is created, Cloud KMS will generate a "wrapping key", which is a public/private key pair. You use the wrapping key to encrypt (also known as wrap) the pre-existing key material to protect it during the import process. The nature of the wrapping key depends on the choice of import_method. When the wrapping key generation is complete, the state will be set to ACTIVE and the public_key can be fetched. The fetched public key can then be used to wrap your pre-existing key material. Once the key material is wrapped, it can be imported into a new CryptoKeyVersion in an existing CryptoKey by calling ImportCryptoKeyVersion. Multiple CryptoKeyVersions can be imported with a single ImportJob. Cloud KMS uses the private key portion of the wrapping key to unwrap the key material. Only Cloud KMS has access to the private key. An ImportJob expires 3 days after it is created. Once expired, Cloud KMS will no longer be able to import or unwrap any key material that was wrapped with the ImportJob\'s public key. For more information, see [Importing a key](https://cloud.google.com/kms/docs/importing-a-key).',
)

export type ImportJob = typeof ImportJobSchema.infer

export const KeyRingSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time at which this KeyRing was created.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name for the KeyRing in the format `projects/*/locations/*/keyRings/*`.',
  ),
}).describe('A KeyRing is a toplevel logical grouping of CryptoKeys.')

export type KeyRing = typeof KeyRingSchema.infer

export const ListCryptoKeyVersionsResponseSchema = type({
  'cryptoKeyVersions?': type(CryptoKeyVersionSchema)
    .array()
    .describe('The list of CryptoKeyVersions.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in ListCryptoKeyVersionsRequest.page_token to retrieve the next page of results.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of CryptoKeyVersions that matched the query.',
  ),
}).describe('Response message for KeyManagementService.ListCryptoKeyVersions.')

export type ListCryptoKeyVersionsResponse = typeof ListCryptoKeyVersionsResponseSchema.infer

export const ListCryptoKeysResponseSchema = type({
  'cryptoKeys?': type(CryptoKeySchema).array().describe('The list of CryptoKeys.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in ListCryptoKeysRequest.page_token to retrieve the next page of results.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of CryptoKeys that matched the query.',
  ),
}).describe('Response message for KeyManagementService.ListCryptoKeys.')

export type ListCryptoKeysResponse = typeof ListCryptoKeysResponseSchema.infer

export const ListEkmConnectionsResponseSchema = type({
  'ekmConnections?': type(EkmConnectionSchema).array().describe('The list of EkmConnections.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in ListEkmConnectionsRequest.page_token to retrieve the next page of results.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of EkmConnections that matched the query.',
  ),
}).describe('Response message for EkmService.ListEkmConnections.')

export type ListEkmConnectionsResponse = typeof ListEkmConnectionsResponseSchema.infer

export const ListImportJobsResponseSchema = type({
  'importJobs?': type(ImportJobSchema).array().describe('The list of ImportJobs.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in ListImportJobsRequest.page_token to retrieve the next page of results.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of ImportJobs that matched the query.',
  ),
}).describe('Response message for KeyManagementService.ListImportJobs.')

export type ListImportJobsResponse = typeof ListImportJobsResponseSchema.infer

export const ListKeyRingsResponseSchema = type({
  'keyRings?': type(KeyRingSchema).array().describe('The list of KeyRings.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in ListKeyRingsRequest.page_token to retrieve the next page of results.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of KeyRings that matched the query.',
  ),
}).describe('Response message for KeyManagementService.ListKeyRings.')

export type ListKeyRingsResponse = typeof ListKeyRingsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const LocationMetadataSchema = type({
  'ekmAvailable?': type('boolean').describe(
    'Indicates whether CryptoKeys with protection_level EXTERNAL can be created in this location.',
  ),
  'hsmAvailable?': type('boolean').describe(
    'Indicates whether CryptoKeys with protection_level HSM can be created in this location.',
  ),
}).describe('Cloud KMS metadata for the given google.cloud.location.Location.')

export type LocationMetadata = typeof LocationMetadataSchema.infer

export const MacSignRequestSchema = type({
  'data?': type('string').describe(
    'Required. The data to sign. The MAC tag is computed over this data field based on the specific algorithm.',
  ),
  'dataCrc32c?': type('string').describe(
    'Optional. An optional CRC32C checksum of the MacSignRequest.data. If specified, KeyManagementService will verify the integrity of the received MacSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacSignRequest.data) is equal to MacSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
}).describe('Request message for KeyManagementService.MacSign.')

export type MacSignRequest = typeof MacSignRequestSchema.infer

export const MacSignResponseSchema = type({
  'mac?': type('string').describe('The created signature.'),
  'macCrc32c?': type('string').describe(
    'Integrity verification field. A CRC32C checksum of the returned MacSignResponse.mac. An integrity check of MacSignResponse.mac can be performed by computing the CRC32C checksum of MacSignResponse.mac and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
  'name?': type('string').describe(
    'The resource name of the CryptoKeyVersion used for signing. Check this field to verify that the intended resource was used for signing.',
  ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe('The ProtectionLevel of the CryptoKeyVersion used for signing.'),
  'verifiedDataCrc32c?': type('boolean').describe(
    "Integrity verification field. A flag indicating whether MacSignRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacSignRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacSignRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
  ),
}).describe('Response message for KeyManagementService.MacSign.')

export type MacSignResponse = typeof MacSignResponseSchema.infer

export const MacVerifyRequestSchema = type({
  'data?': type('string').describe(
    'Required. The data used previously as a MacSignRequest.data to generate the MAC tag.',
  ),
  'dataCrc32c?': type('string').describe(
    'Optional. An optional CRC32C checksum of the MacVerifyRequest.data. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.data) is equal to MacVerifyRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
  'mac?': type('string').describe('Required. The signature to verify.'),
  'macCrc32c?': type('string').describe(
    'Optional. An optional CRC32C checksum of the MacVerifyRequest.mac. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.mac using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.tag) is equal to MacVerifyRequest.mac_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
  ),
}).describe('Request message for KeyManagementService.MacVerify.')

export type MacVerifyRequest = typeof MacVerifyRequestSchema.infer

export const MacVerifyResponseSchema = type({
  'name?': type('string').describe(
    'The resource name of the CryptoKeyVersion used for verification. Check this field to verify that the intended resource was used for verification.',
  ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe('The ProtectionLevel of the CryptoKeyVersion used for verification.'),
  'success?': type('boolean').describe(
    'This field indicates whether or not the verification operation for MacVerifyRequest.mac over MacVerifyRequest.data was successful.',
  ),
  'verifiedDataCrc32c?': type('boolean').describe(
    "Integrity verification field. A flag indicating whether MacVerifyRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacVerifyRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacVerifyRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
  ),
  'verifiedMacCrc32c?': type('boolean').describe(
    "Integrity verification field. A flag indicating whether MacVerifyRequest.mac_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacVerifyRequest.mac_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacVerifyRequest.mac_crc32c but this field is still false, discard the response and perform a limited number of retries.",
  ),
  'verifiedSuccessIntegrity?': type('boolean').describe(
    'Integrity verification field. This value is used for the integrity verification of [MacVerifyResponse.success]. If the value of this field contradicts the value of [MacVerifyResponse.success], discard the response and perform a limited number of retries.',
  ),
}).describe('Response message for KeyManagementService.MacVerify.')

export type MacVerifyResponse = typeof MacVerifyResponseSchema.infer

export const PolicySchema = type({
  'auditConfigs?': type(AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const PublicKeySchema = type({
  'algorithm?': type
    .enumerated(
      'CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED',
      'GOOGLE_SYMMETRIC_ENCRYPTION',
      'RSA_SIGN_PSS_2048_SHA256',
      'RSA_SIGN_PSS_3072_SHA256',
      'RSA_SIGN_PSS_4096_SHA256',
      'RSA_SIGN_PSS_4096_SHA512',
      'RSA_SIGN_PKCS1_2048_SHA256',
      'RSA_SIGN_PKCS1_3072_SHA256',
      'RSA_SIGN_PKCS1_4096_SHA256',
      'RSA_SIGN_PKCS1_4096_SHA512',
      'RSA_SIGN_RAW_PKCS1_2048',
      'RSA_SIGN_RAW_PKCS1_3072',
      'RSA_SIGN_RAW_PKCS1_4096',
      'RSA_DECRYPT_OAEP_2048_SHA256',
      'RSA_DECRYPT_OAEP_3072_SHA256',
      'RSA_DECRYPT_OAEP_4096_SHA256',
      'RSA_DECRYPT_OAEP_4096_SHA512',
      'RSA_DECRYPT_OAEP_2048_SHA1',
      'RSA_DECRYPT_OAEP_3072_SHA1',
      'RSA_DECRYPT_OAEP_4096_SHA1',
      'EC_SIGN_P256_SHA256',
      'EC_SIGN_P384_SHA384',
      'EC_SIGN_SECP256K1_SHA256',
      'HMAC_SHA256',
      'HMAC_SHA1',
      'HMAC_SHA384',
      'HMAC_SHA512',
      'HMAC_SHA224',
      'EXTERNAL_SYMMETRIC_ENCRYPTION',
    )
    .describe('The Algorithm associated with this key.'),
  'name?': type('string').describe(
    'The name of the CryptoKeyVersion public key. Provided here for verification. NOTE: This field is in Beta.',
  ),
  'pem?': type('string').describe(
    'The public key, encoded in PEM format. For more information, see the [RFC 7468](https://tools.ietf.org/html/rfc7468) sections for [General Considerations](https://tools.ietf.org/html/rfc7468#section-2) and [Textual Encoding of Subject Public Key Info] (https://tools.ietf.org/html/rfc7468#section-13).',
  ),
  'pemCrc32c?': type('string').describe(
    'Integrity verification field. A CRC32C checksum of the returned PublicKey.pem. An integrity check of PublicKey.pem can be performed by computing the CRC32C checksum of PublicKey.pem and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type. NOTE: This field is in Beta.',
  ),
  'protectionLevel?': type(
    "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
  ).describe('The ProtectionLevel of the CryptoKeyVersion public key.'),
}).describe('The public key for a given CryptoKeyVersion. Obtained via GetPublicKey.')

export type PublicKey = typeof PublicKeySchema.infer

export const RestoreCryptoKeyVersionRequestSchema = type({}).describe(
  'Request message for KeyManagementService.RestoreCryptoKeyVersion.',
)

export type RestoreCryptoKeyVersionRequest = typeof RestoreCryptoKeyVersionRequestSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const UpdateCryptoKeyPrimaryVersionRequestSchema = type({
  'cryptoKeyVersionId?': type('string').describe(
    'Required. The id of the child CryptoKeyVersion to use as primary.',
  ),
}).describe('Request message for KeyManagementService.UpdateCryptoKeyPrimaryVersion.')

export type UpdateCryptoKeyPrimaryVersionRequest =
  typeof UpdateCryptoKeyPrimaryVersionRequestSchema.infer

export const VerifyConnectivityResponseSchema = type({}).describe(
  'Response message for EkmService.VerifyConnectivity.',
)

export type VerifyConnectivityResponse = typeof VerifyConnectivityResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloudkms':
          'View and manage your keys and secrets stored in Cloud Key Management Service',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloudkms':
          'View and manage your keys and secrets stored in Cloud Key Management Service',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1LocationGenerateRandomBytesHandler = defineHandler({
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GenerateRandomBytesRequestSchema['~standard'] },
  response: { '~standard': GenerateRandomBytesResponseSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ImportJobSchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': CryptoKeyVersionSchema['~standard'] },
  response: { '~standard': CryptoKeyVersionSchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1NamePublicKeyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PublicKeySchema['~standard'] },
})

export const postV1NameAsymmetricDecryptHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AsymmetricDecryptRequestSchema['~standard'] },
  response: { '~standard': AsymmetricDecryptResponseSchema['~standard'] },
})

export const postV1NameAsymmetricSignHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AsymmetricSignRequestSchema['~standard'] },
  response: { '~standard': AsymmetricSignResponseSchema['~standard'] },
})

export const postV1NameDecryptHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DecryptRequestSchema['~standard'] },
  response: { '~standard': DecryptResponseSchema['~standard'] },
})

export const postV1NameDestroyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DestroyCryptoKeyVersionRequestSchema['~standard'] },
  response: { '~standard': CryptoKeyVersionSchema['~standard'] },
})

export const postV1NameEncryptHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EncryptRequestSchema['~standard'] },
  response: { '~standard': EncryptResponseSchema['~standard'] },
})

export const postV1NameMacSignHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': MacSignRequestSchema['~standard'] },
  response: { '~standard': MacSignResponseSchema['~standard'] },
})

export const postV1NameMacVerifyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': MacVerifyRequestSchema['~standard'] },
  response: { '~standard': MacVerifyResponseSchema['~standard'] },
})

export const postV1NameRestoreHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RestoreCryptoKeyVersionRequestSchema['~standard'] },
  response: { '~standard': CryptoKeyVersionSchema['~standard'] },
})

export const postV1NameUpdatePrimaryVersionHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateCryptoKeyPrimaryVersionRequestSchema['~standard'] },
  response: { '~standard': CryptoKeySchema['~standard'] },
})

export const getV1NameVerifyConnectivityHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': VerifyConnectivityResponseSchema['~standard'] },
})

export const getV1ParentCryptoKeyVersionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': ListCryptoKeyVersionsResponseSchema['~standard'] },
})

export const postV1ParentCryptoKeyVersionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CryptoKeyVersionSchema['~standard'] },
  response: { '~standard': CryptoKeyVersionSchema['~standard'] },
})

export const postV1ParentCryptoKeyVersionsImportHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ImportCryptoKeyVersionRequestSchema['~standard'] },
  response: { '~standard': CryptoKeyVersionSchema['~standard'] },
})

export const getV1ParentCryptoKeysHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'versionView?': "'CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': ListCryptoKeysResponseSchema['~standard'] },
})

export const postV1ParentCryptoKeysHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'cryptoKeyId?': 'string',
      'skipInitialVersionCreation?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': CryptoKeySchema['~standard'] },
  response: { '~standard': CryptoKeySchema['~standard'] },
})

export const getV1ParentEkmConnectionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListEkmConnectionsResponseSchema['~standard'] },
})

export const postV1ParentEkmConnectionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ekmConnectionId?': 'string',
    })['~standard'],
  },
  json: { '~standard': EkmConnectionSchema['~standard'] },
  response: { '~standard': EkmConnectionSchema['~standard'] },
})

export const getV1ParentImportJobsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListImportJobsResponseSchema['~standard'] },
})

export const postV1ParentImportJobsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'importJobId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ImportJobSchema['~standard'] },
  response: { '~standard': ImportJobSchema['~standard'] },
})

export const getV1ParentKeyRingsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListKeyRingsResponseSchema['~standard'] },
})

export const postV1ParentKeyRingsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'keyRingId?': 'string',
    })['~standard'],
  },
  json: { '~standard': KeyRingSchema['~standard'] },
  response: { '~standard': KeyRingSchema['~standard'] },
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})
