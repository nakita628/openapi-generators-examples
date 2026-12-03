import { t } from 'elysia'

export const AsymmetricDecryptRequestSchema = t.Object(
  {
    ciphertext: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Required. The data encrypted with the named CryptoKeyVersion's public key using OAEP.",
      }),
    ),
    ciphertextCrc32c: t.Optional(
      t.String({
        description:
          'Optional. An optional CRC32C checksum of the AsymmetricDecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received AsymmetricDecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricDecryptRequest.ciphertext) is equal to AsymmetricDecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { description: 'Request message for KeyManagementService.AsymmetricDecrypt.' },
)

export const AsymmetricDecryptResponseSchema = t.Object(
  {
    plaintext: t.Optional(
      t.String({
        format: 'byte',
        description: 'The decrypted data originally encrypted with the matching public key.',
      }),
    ),
    plaintextCrc32c: t.Optional(
      t.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned AsymmetricDecryptResponse.plaintext. An integrity check of AsymmetricDecryptResponse.plaintext can be performed by computing the CRC32C checksum of AsymmetricDecryptResponse.plaintext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    protectionLevel: t.Optional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description: 'The ProtectionLevel of the CryptoKeyVersion used in decryption.',
        default: undefined,
      }),
    ),
    verifiedCiphertextCrc32c: t.Optional(
      t.Boolean({
        description:
          "Integrity verification field. A flag indicating whether AsymmetricDecryptRequest.ciphertext_crc32c was received by KeyManagementService and used for the integrity verification of the ciphertext. A false value of this field indicates either that AsymmetricDecryptRequest.ciphertext_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricDecryptRequest.ciphertext_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.AsymmetricDecrypt.' },
)

export const DigestSchema = t.Object(
  {
    sha256: t.Optional(
      t.String({
        format: 'byte',
        description: 'A message digest produced with the SHA-256 algorithm.',
      }),
    ),
    sha384: t.Optional(
      t.String({
        format: 'byte',
        description: 'A message digest produced with the SHA-384 algorithm.',
      }),
    ),
    sha512: t.Optional(
      t.String({
        format: 'byte',
        description: 'A message digest produced with the SHA-512 algorithm.',
      }),
    ),
  },
  { description: 'A Digest holds a cryptographic message digest.' },
)

export const AsymmetricSignRequestSchema = t.Object(
  {
    data: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Optional. The data to sign. It can't be supplied if AsymmetricSignRequest.digest is supplied.",
      }),
    ),
    dataCrc32c: t.Optional(
      t.String({
        description:
          'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.data. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.data) is equal to AsymmetricSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    digest: t.Optional(DigestSchema),
    digestCrc32c: t.Optional(
      t.String({
        description:
          'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.digest. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.digest using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.digest) is equal to AsymmetricSignRequest.digest_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { description: 'Request message for KeyManagementService.AsymmetricSign.' },
)

export const AsymmetricSignResponseSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The resource name of the CryptoKeyVersion used for signing. Check this field to verify that the intended resource was used for signing.',
      }),
    ),
    protectionLevel: t.Optional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description: 'The ProtectionLevel of the CryptoKeyVersion used for signing.',
        default: undefined,
      }),
    ),
    signature: t.Optional(t.String({ format: 'byte', description: 'The created signature.' })),
    signatureCrc32c: t.Optional(
      t.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned AsymmetricSignResponse.signature. An integrity check of AsymmetricSignResponse.signature can be performed by computing the CRC32C checksum of AsymmetricSignResponse.signature and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    verifiedDataCrc32c: t.Optional(
      t.Boolean({
        description:
          "Integrity verification field. A flag indicating whether AsymmetricSignRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that AsymmetricSignRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricSignRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
    verifiedDigestCrc32c: t.Optional(
      t.Boolean({
        description:
          "Integrity verification field. A flag indicating whether AsymmetricSignRequest.digest_crc32c was received by KeyManagementService and used for the integrity verification of the digest. A false value of this field indicates either that AsymmetricSignRequest.digest_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricSignRequest.digest_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.AsymmetricSign.' },
)

export const AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const ExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const CertificateSchema = t.Object(
  {
    issuer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The issuer distinguished name in RFC 2253 format. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    notAfterTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The certificate is not valid after this time. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    notBeforeTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The certificate is not valid before this time. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    parsed: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. True if the certificate was parsed successfully.',
        readOnly: true,
      }),
    ),
    rawDer: t.Optional(
      t.String({
        format: 'byte',
        description: 'Required. The raw certificate bytes in DER format.',
      }),
    ),
    serialNumber: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The certificate serial number as a hex string. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    sha256Fingerprint: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The SHA-256 certificate fingerprint as a hex string. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    subject: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The subject distinguished name in RFC 2253 format. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    subjectAlternativeDnsNames: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The subject Alternative DNS names. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A Certificate represents an X.509 certificate used to authenticate HTTPS connections to EKM replicas.',
  },
)

export const CertificateChainsSchema = t.Object(
  {
    caviumCerts: t.Optional(
      t.Array(t.String(), {
        description: 'Cavium certificate chain corresponding to the attestation.',
      }),
    ),
    googleCardCerts: t.Optional(
      t.Array(t.String(), {
        description: 'Google card certificate chain corresponding to the attestation.',
      }),
    ),
    googlePartitionCerts: t.Optional(
      t.Array(t.String(), {
        description: 'Google partition certificate chain corresponding to the attestation.',
      }),
    ),
  },
  {
    description:
      'Certificate chains needed to verify the attestation. Certificates in chains are PEM-encoded and are ordered based on https://tools.ietf.org/html/rfc5246#section-7.4.2.',
  },
)

export const KeyOperationAttestationSchema = t.Object(
  {
    certChains: t.ReadonlyOptional(CertificateChainsSchema),
    content: t.ReadonlyOptional(
      t.String({
        format: 'byte',
        description:
          'Output only. The attestation data provided by the HSM when the key operation was performed.',
        readOnly: true,
      }),
    ),
    format: t.ReadonlyOptional(
      t.UnionEnum(
        ['ATTESTATION_FORMAT_UNSPECIFIED', 'CAVIUM_V1_COMPRESSED', 'CAVIUM_V2_COMPRESSED'],
        {
          description: 'Output only. The format of the attestation data.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Contains an HSM-generated attestation about a key operation. For more information, see [Verifying attestations] (https://cloud.google.com/kms/docs/attest-key).',
  },
)

export const ExternalProtectionLevelOptionsSchema = t.Object(
  {
    ekmConnectionKeyPath: t.Optional(
      t.String({
        description:
          'The path to the external key material on the EKM when using EkmConnection e.g., "v0/my/key". Set this field instead of external_key_uri when using an EkmConnection.',
      }),
    ),
    externalKeyUri: t.Optional(
      t.String({
        description: 'The URI for an external resource that this CryptoKeyVersion represents.',
      }),
    ),
  },
  {
    description:
      'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
  },
)

export const CryptoKeyVersionSchema = t.Object(
  {
    algorithm: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    attestation: t.ReadonlyOptional(KeyOperationAttestationSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which this CryptoKeyVersion was created.',
        readOnly: true,
      }),
    ),
    destroyEventTime: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
        readOnly: true,
      }),
    ),
    destroyTime: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
        readOnly: true,
      }),
    ),
    externalDestructionFailureReason: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
        readOnly: true,
      }),
    ),
    externalProtectionLevelOptions: t.Optional(ExternalProtectionLevelOptionsSchema),
    generateTime: t.ReadonlyOptional(
      t.String({
        description: "Output only. The time this CryptoKeyVersion's key material was generated.",
        readOnly: true,
      }),
    ),
    generationFailureReason: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
        readOnly: true,
      }),
    ),
    importFailureReason: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
        readOnly: true,
      }),
    ),
    importJob: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
        readOnly: true,
      }),
    ),
    importTime: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name for this CryptoKeyVersion in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.',
        readOnly: true,
      }),
    ),
    protectionLevel: t.ReadonlyOptional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description:
          'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
        readOnly: true,
        default: undefined,
      }),
    ),
    reimportEligible: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
        readOnly: true,
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'CRYPTO_KEY_VERSION_STATE_UNSPECIFIED',
          'PENDING_GENERATION',
          'ENABLED',
          'DISABLED',
          'DESTROYED',
          'DESTROY_SCHEDULED',
          'PENDING_IMPORT',
          'IMPORT_FAILED',
          'GENERATION_FAILED',
          'PENDING_EXTERNAL_DESTRUCTION',
          'EXTERNAL_DESTRUCTION_FAILED',
        ],
        { description: 'The current state of the CryptoKeyVersion.', default: undefined },
      ),
    ),
  },
  {
    description:
      'A CryptoKeyVersion represents an individual cryptographic key, and the associated key material. An ENABLED version can be used for cryptographic operations. For security reasons, the raw cryptographic key material represented by a CryptoKeyVersion can never be viewed or exported. It can only be used to encrypt, decrypt, or sign data when an authorized user or application invokes Cloud KMS.',
  },
)

export const CryptoKeyVersionTemplateSchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Required. Algorithm to use when creating a CryptoKeyVersion based on this template. For backwards compatibility, GOOGLE_SYMMETRIC_ENCRYPTION is implied if both this field is omitted and CryptoKey.purpose is ENCRYPT_DECRYPT.',
          default: undefined,
        },
      ),
    ),
    protectionLevel: t.Optional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description:
          'ProtectionLevel to use when creating a CryptoKeyVersion based on this template. Immutable. Defaults to SOFTWARE.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A CryptoKeyVersionTemplate specifies the properties to use when creating a new CryptoKeyVersion, either manually with CreateCryptoKeyVersion or automatically as a result of auto-rotation.',
  },
)

export const CryptoKeySchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which this CryptoKey was created.',
        readOnly: true,
      }),
    ),
    cryptoKeyBackend: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.',
      }),
    ),
    destroyScheduledDuration: t.Optional(
      t.String({
        description:
          'Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 24 hours.',
      }),
    ),
    importOnly: t.Optional(
      t.Boolean({ description: 'Immutable. Whether this key may contain imported versions only.' }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.',
        readOnly: true,
      }),
    ),
    nextRotationTime: t.Optional(
      t.String({
        description:
          'At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
      }),
    ),
    primary: t.ReadonlyOptional(CryptoKeyVersionSchema),
    purpose: t.Optional(
      t.UnionEnum(
        [
          'CRYPTO_KEY_PURPOSE_UNSPECIFIED',
          'ENCRYPT_DECRYPT',
          'ASYMMETRIC_SIGN',
          'ASYMMETRIC_DECRYPT',
          'MAC',
        ],
        { description: 'Immutable. The immutable purpose of this CryptoKey.', default: undefined },
      ),
    ),
    rotationPeriod: t.Optional(
      t.String({
        description:
          'next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
      }),
    ),
    versionTemplate: t.Optional(CryptoKeyVersionTemplateSchema),
  },
  {
    description:
      'A CryptoKey represents a logical key that can be used for cryptographic operations. A CryptoKey is made up of zero or more versions, which represent the actual key material used in cryptographic operations.',
  },
)

export const DecryptRequestSchema = t.Object(
  {
    additionalAuthenticatedData: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Optional. Optional data that must match the data originally supplied in EncryptRequest.additional_authenticated_data.',
      }),
    ),
    additionalAuthenticatedDataCrc32c: t.Optional(
      t.String({
        description:
          'Optional. An optional CRC32C checksum of the DecryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.additional_authenticated_data) is equal to DecryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    ciphertext: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Required. The encrypted data originally returned in EncryptResponse.ciphertext.',
      }),
    ),
    ciphertextCrc32c: t.Optional(
      t.String({
        description:
          'Optional. An optional CRC32C checksum of the DecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.ciphertext) is equal to DecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { description: 'Request message for KeyManagementService.Decrypt.' },
)

export const DecryptResponseSchema = t.Object(
  {
    plaintext: t.Optional(
      t.String({
        format: 'byte',
        description: 'The decrypted data originally supplied in EncryptRequest.plaintext.',
      }),
    ),
    plaintextCrc32c: t.Optional(
      t.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned DecryptResponse.plaintext. An integrity check of DecryptResponse.plaintext can be performed by computing the CRC32C checksum of DecryptResponse.plaintext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: receiving this response message indicates that KeyManagementService is able to successfully decrypt the ciphertext. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    protectionLevel: t.Optional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description: 'The ProtectionLevel of the CryptoKeyVersion used in decryption.',
        default: undefined,
      }),
    ),
    usedPrimary: t.Optional(
      t.Boolean({
        description: 'Whether the Decryption was performed using the primary key version.',
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.Decrypt.' },
)

export const DestroyCryptoKeyVersionRequestSchema = t.Object(
  {},
  { description: 'Request message for KeyManagementService.DestroyCryptoKeyVersion.' },
)

export const EkmConfigSchema = t.Object(
  {
    defaultEkmConnection: t.Optional(
      t.String({
        description:
          'Optional. Resource name of the default EkmConnection. Setting this field to the empty string removes the default.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name for the EkmConfig in the format `projects/*/locations/*/ekmConfig`.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'An EkmConfig is a singleton resource that represents configuration parameters that apply to all CryptoKeys and CryptoKeyVersions with a ProtectionLevel of EXTERNAL_VPC in a given project and location.',
  },
)

export const ServiceResolverSchema = t.Object(
  {
    endpointFilter: t.Optional(
      t.String({
        description:
          'Optional. The filter applied to the endpoints of the resolved service. If no filter is specified, all endpoints will be considered. An endpoint will be chosen arbitrarily from the filtered list for each request. For endpoint filter syntax and examples, see https://cloud.google.com/service-directory/docs/reference/rpc/google.cloud.servicedirectory.v1#resolveservicerequest.',
      }),
    ),
    hostname: t.Optional(
      t.String({
        description: 'Required. The hostname of the EKM replica used at TLS and HTTP layers.',
      }),
    ),
    serverCertificates: t.Optional(
      t.Array(CertificateSchema, {
        description:
          'Required. A list of leaf server certificates used to authenticate HTTPS connections to the EKM replica. Currently, a maximum of 10 Certificate is supported.',
      }),
    ),
    serviceDirectoryService: t.Optional(
      t.String({
        description:
          'Required. The resource name of the Service Directory service pointing to an EKM replica, in the format `projects/*/locations/*/namespaces/*/services/*`.',
      }),
    ),
  },
  {
    description:
      'A ServiceResolver represents an EKM replica that can be reached within an EkmConnection.',
  },
)

export const EkmConnectionSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the EkmConnection was created.',
        readOnly: true,
      }),
    ),
    cryptoSpacePath: t.Optional(
      t.String({
        description:
          'Optional. Identifies the EKM Crypto Space that this EkmConnection maps to. Note: This field is required if KeyManagementMode is CLOUD_KMS.',
      }),
    ),
    etag: t.Optional(
      t.String({ description: 'Optional. Etag of the currently stored EkmConnection.' }),
    ),
    keyManagementMode: t.Optional(
      t.UnionEnum(['KEY_MANAGEMENT_MODE_UNSPECIFIED', 'MANUAL', 'CLOUD_KMS'], {
        description:
          'Optional. Describes who can perform control plane operations on the EKM. If unset, this defaults to MANUAL.',
        default: undefined,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name for the EkmConnection in the format `projects/*/locations/*/ekmConnections/*`.',
        readOnly: true,
      }),
    ),
    serviceResolvers: t.Optional(
      t.Array(ServiceResolverSchema, {
        description:
          'A list of ServiceResolvers where the EKM can be reached. There should be one ServiceResolver per EKM replica. Currently, only a single ServiceResolver is supported.',
      }),
    ),
  },
  {
    description:
      'An EkmConnection represents an individual EKM connection. It can be used for creating CryptoKeys and CryptoKeyVersions with a ProtectionLevel of EXTERNAL_VPC, as well as performing cryptographic operations using keys created within the EkmConnection.',
  },
)

export const EncryptRequestSchema = t.Object(
  {
    additionalAuthenticatedData: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Optional. Optional data that, if specified, must also be provided during decryption through DecryptRequest.additional_authenticated_data. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys the AAD must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
      }),
    ),
    additionalAuthenticatedDataCrc32c: t.Optional(
      t.String({
        description:
          'Optional. An optional CRC32C checksum of the EncryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.additional_authenticated_data) is equal to EncryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    plaintext: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Required. The data to encrypt. Must be no larger than 64KiB. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys, the plaintext must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
      }),
    ),
    plaintextCrc32c: t.Optional(
      t.String({
        description:
          'Optional. An optional CRC32C checksum of the EncryptRequest.plaintext. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.plaintext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.plaintext) is equal to EncryptRequest.plaintext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { description: 'Request message for KeyManagementService.Encrypt.' },
)

export const EncryptResponseSchema = t.Object(
  {
    ciphertext: t.Optional(t.String({ format: 'byte', description: 'The encrypted data.' })),
    ciphertextCrc32c: t.Optional(
      t.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned EncryptResponse.ciphertext. An integrity check of EncryptResponse.ciphertext can be performed by computing the CRC32C checksum of EncryptResponse.ciphertext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the CryptoKeyVersion used in encryption. Check this field to verify that the intended resource was used for encryption.',
      }),
    ),
    protectionLevel: t.Optional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description: 'The ProtectionLevel of the CryptoKeyVersion used in encryption.',
        default: undefined,
      }),
    ),
    verifiedAdditionalAuthenticatedDataCrc32c: t.Optional(
      t.Boolean({
        description:
          "Integrity verification field. A flag indicating whether EncryptRequest.additional_authenticated_data_crc32c was received by KeyManagementService and used for the integrity verification of the AAD. A false value of this field indicates either that EncryptRequest.additional_authenticated_data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set EncryptRequest.additional_authenticated_data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
    verifiedPlaintextCrc32c: t.Optional(
      t.Boolean({
        description:
          "Integrity verification field. A flag indicating whether EncryptRequest.plaintext_crc32c was received by KeyManagementService and used for the integrity verification of the plaintext. A false value of this field indicates either that EncryptRequest.plaintext_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set EncryptRequest.plaintext_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.Encrypt.' },
)

export const GenerateRandomBytesRequestSchema = t.Object(
  {
    lengthBytes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The length in bytes of the amount of randomness to retrieve. Minimum 8 bytes, maximum 1024 bytes.',
      }),
    ),
    protectionLevel: t.Optional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description:
          'The ProtectionLevel to use when generating the random data. Currently, only HSM protection level is supported.',
        default: undefined,
      }),
    ),
  },
  { description: 'Request message for KeyManagementService.GenerateRandomBytes.' },
)

export const GenerateRandomBytesResponseSchema = t.Object(
  {
    data: t.Optional(t.String({ format: 'byte', description: 'The generated data.' })),
    dataCrc32c: t.Optional(
      t.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned GenerateRandomBytesResponse.data. An integrity check of GenerateRandomBytesResponse.data can be performed by computing the CRC32C checksum of GenerateRandomBytesResponse.data and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.GenerateRandomBytes.' },
)

export const ImportCryptoKeyVersionRequestSchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Required. The algorithm of the key being imported. This does not need to match the version_template of the CryptoKey this version imports into.',
          default: undefined,
        },
      ),
    ),
    cryptoKeyVersion: t.Optional(
      t.String({
        description:
          'Optional. The optional name of an existing CryptoKeyVersion to target for an import operation. If this field is not present, a new CryptoKeyVersion containing the supplied key material is created. If this field is present, the supplied key material is imported into the existing CryptoKeyVersion. To import into an existing CryptoKeyVersion, the CryptoKeyVersion must be a child of ImportCryptoKeyVersionRequest.parent, have been previously created via ImportCryptoKeyVersion, and be in DESTROYED or IMPORT_FAILED state. The key material and algorithm must match the previous CryptoKeyVersion exactly if the CryptoKeyVersion has ever contained key material.',
      }),
    ),
    importJob: t.Optional(
      t.String({
        description: 'Required. The name of the ImportJob that was used to wrap this key material.',
      }),
    ),
    rsaAesWrappedKey: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Optional. This field has the same meaning as wrapped_key. Prefer to use that field in new work. Either that field or this field (but not both) must be specified.',
      }),
    ),
    wrappedKey: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Optional. The wrapped key material to import. Before wrapping, key material must be formatted. If importing symmetric key material, the expected key material format is plain bytes. If importing asymmetric key material, the expected key material format is PKCS#8-encoded DER (the PrivateKeyInfo structure from RFC 5208). When wrapping with import methods (RSA_OAEP_3072_SHA1_AES_256 or RSA_OAEP_4096_SHA1_AES_256 or RSA_OAEP_3072_SHA256_AES_256 or RSA_OAEP_4096_SHA256_AES_256), this field must contain the concatenation of: 1. An ephemeral AES-256 wrapping key wrapped with the public_key using RSAES-OAEP with SHA-1/SHA-256, MGF1 with SHA-1/SHA-256, and an empty label. 2. The formatted key to be imported, wrapped with the ephemeral AES-256 key using AES-KWP (RFC 5649). This format is the same as the format produced by PKCS#11 mechanism CKM_RSA_AES_KEY_WRAP. When wrapping with import methods (RSA_OAEP_3072_SHA256 or RSA_OAEP_4096_SHA256), this field must contain the formatted key to be imported, wrapped with the public_key using RSAES-OAEP with SHA-256, MGF1 with SHA-256, and an empty label.',
      }),
    ),
  },
  { description: 'Request message for KeyManagementService.ImportCryptoKeyVersion.' },
)

export const WrappingPublicKeySchema = t.Object(
  {
    pem: t.Optional(
      t.String({
        description:
          'The public key, encoded in PEM format. For more information, see the [RFC 7468](https://tools.ietf.org/html/rfc7468) sections for [General Considerations](https://tools.ietf.org/html/rfc7468#section-2) and [Textual Encoding of Subject Public Key Info] (https://tools.ietf.org/html/rfc7468#section-13).',
      }),
    ),
  },
  {
    description:
      'The public key component of the wrapping key. For details of the type of key this public key corresponds to, see the ImportMethod.',
  },
)

export const ImportJobSchema = t.Object(
  {
    attestation: t.ReadonlyOptional(KeyOperationAttestationSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which this ImportJob was created.',
        readOnly: true,
      }),
    ),
    expireEventTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time this ImportJob expired. Only present if state is EXPIRED.',
        readOnly: true,
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which this ImportJob is scheduled for expiration and can no longer be used to import key material.',
        readOnly: true,
      }),
    ),
    generateTime: t.ReadonlyOptional(
      t.String({
        description: "Output only. The time this ImportJob's key material was generated.",
        readOnly: true,
      }),
    ),
    importMethod: t.Optional(
      t.UnionEnum(
        [
          'IMPORT_METHOD_UNSPECIFIED',
          'RSA_OAEP_3072_SHA1_AES_256',
          'RSA_OAEP_4096_SHA1_AES_256',
          'RSA_OAEP_3072_SHA256_AES_256',
          'RSA_OAEP_4096_SHA256_AES_256',
          'RSA_OAEP_3072_SHA256',
          'RSA_OAEP_4096_SHA256',
        ],
        {
          description:
            'Required. Immutable. The wrapping method to be used for incoming key material.',
          default: undefined,
        },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name for this ImportJob in the format `projects/*/locations/*/keyRings/*/importJobs/*`.',
        readOnly: true,
      }),
    ),
    protectionLevel: t.Optional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description:
          'Required. Immutable. The protection level of the ImportJob. This must match the protection_level of the version_template on the CryptoKey you attempt to import into.',
        default: undefined,
      }),
    ),
    publicKey: t.ReadonlyOptional(WrappingPublicKeySchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['IMPORT_JOB_STATE_UNSPECIFIED', 'PENDING_GENERATION', 'ACTIVE', 'EXPIRED'], {
        description:
          'Output only. The current state of the ImportJob, indicating if it can be used.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'An ImportJob can be used to create CryptoKeys and CryptoKeyVersions using pre-existing key material, generated outside of Cloud KMS. When an ImportJob is created, Cloud KMS will generate a "wrapping key", which is a public/private key pair. You use the wrapping key to encrypt (also known as wrap) the pre-existing key material to protect it during the import process. The nature of the wrapping key depends on the choice of import_method. When the wrapping key generation is complete, the state will be set to ACTIVE and the public_key can be fetched. The fetched public key can then be used to wrap your pre-existing key material. Once the key material is wrapped, it can be imported into a new CryptoKeyVersion in an existing CryptoKey by calling ImportCryptoKeyVersion. Multiple CryptoKeyVersions can be imported with a single ImportJob. Cloud KMS uses the private key portion of the wrapping key to unwrap the key material. Only Cloud KMS has access to the private key. An ImportJob expires 3 days after it is created. Once expired, Cloud KMS will no longer be able to import or unwrap any key material that was wrapped with the ImportJob\'s public key. For more information, see [Importing a key](https://cloud.google.com/kms/docs/importing-a-key).',
  },
)

export const KeyRingSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which this KeyRing was created.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name for the KeyRing in the format `projects/*/locations/*/keyRings/*`.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A KeyRing is a toplevel logical grouping of CryptoKeys.' },
)

export const ListCryptoKeyVersionsResponseSchema = t.Object(
  {
    cryptoKeyVersions: t.Optional(
      t.Array(CryptoKeyVersionSchema, { description: 'The list of CryptoKeyVersions.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this value in ListCryptoKeyVersionsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of CryptoKeyVersions that matched the query.',
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.ListCryptoKeyVersions.' },
)

export const ListCryptoKeysResponseSchema = t.Object(
  {
    cryptoKeys: t.Optional(t.Array(CryptoKeySchema, { description: 'The list of CryptoKeys.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this value in ListCryptoKeysRequest.page_token to retrieve the next page of results.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of CryptoKeys that matched the query.',
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.ListCryptoKeys.' },
)

export const ListEkmConnectionsResponseSchema = t.Object(
  {
    ekmConnections: t.Optional(
      t.Array(EkmConnectionSchema, { description: 'The list of EkmConnections.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this value in ListEkmConnectionsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of EkmConnections that matched the query.',
      }),
    ),
  },
  { description: 'Response message for EkmService.ListEkmConnections.' },
)

export const ListImportJobsResponseSchema = t.Object(
  {
    importJobs: t.Optional(t.Array(ImportJobSchema, { description: 'The list of ImportJobs.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this value in ListImportJobsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of ImportJobs that matched the query.',
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.ListImportJobs.' },
)

export const ListKeyRingsResponseSchema = t.Object(
  {
    keyRings: t.Optional(t.Array(KeyRingSchema, { description: 'The list of KeyRings.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this value in ListKeyRingsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of KeyRings that matched the query.',
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.ListKeyRings.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const LocationMetadataSchema = t.Object(
  {
    ekmAvailable: t.Optional(
      t.Boolean({
        description:
          'Indicates whether CryptoKeys with protection_level EXTERNAL can be created in this location.',
      }),
    ),
    hsmAvailable: t.Optional(
      t.Boolean({
        description:
          'Indicates whether CryptoKeys with protection_level HSM can be created in this location.',
      }),
    ),
  },
  { description: 'Cloud KMS metadata for the given google.cloud.location.Location.' },
)

export const MacSignRequestSchema = t.Object(
  {
    data: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Required. The data to sign. The MAC tag is computed over this data field based on the specific algorithm.',
      }),
    ),
    dataCrc32c: t.Optional(
      t.String({
        description:
          'Optional. An optional CRC32C checksum of the MacSignRequest.data. If specified, KeyManagementService will verify the integrity of the received MacSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacSignRequest.data) is equal to MacSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { description: 'Request message for KeyManagementService.MacSign.' },
)

export const MacSignResponseSchema = t.Object(
  {
    mac: t.Optional(t.String({ format: 'byte', description: 'The created signature.' })),
    macCrc32c: t.Optional(
      t.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned MacSignResponse.mac. An integrity check of MacSignResponse.mac can be performed by computing the CRC32C checksum of MacSignResponse.mac and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the CryptoKeyVersion used for signing. Check this field to verify that the intended resource was used for signing.',
      }),
    ),
    protectionLevel: t.Optional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description: 'The ProtectionLevel of the CryptoKeyVersion used for signing.',
        default: undefined,
      }),
    ),
    verifiedDataCrc32c: t.Optional(
      t.Boolean({
        description:
          "Integrity verification field. A flag indicating whether MacSignRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacSignRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacSignRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.MacSign.' },
)

export const MacVerifyRequestSchema = t.Object(
  {
    data: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Required. The data used previously as a MacSignRequest.data to generate the MAC tag.',
      }),
    ),
    dataCrc32c: t.Optional(
      t.String({
        description:
          'Optional. An optional CRC32C checksum of the MacVerifyRequest.data. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.data) is equal to MacVerifyRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    mac: t.Optional(
      t.String({ format: 'byte', description: 'Required. The signature to verify.' }),
    ),
    macCrc32c: t.Optional(
      t.String({
        description:
          'Optional. An optional CRC32C checksum of the MacVerifyRequest.mac. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.mac using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.tag) is equal to MacVerifyRequest.mac_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { description: 'Request message for KeyManagementService.MacVerify.' },
)

export const MacVerifyResponseSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The resource name of the CryptoKeyVersion used for verification. Check this field to verify that the intended resource was used for verification.',
      }),
    ),
    protectionLevel: t.Optional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description: 'The ProtectionLevel of the CryptoKeyVersion used for verification.',
        default: undefined,
      }),
    ),
    success: t.Optional(
      t.Boolean({
        description:
          'This field indicates whether or not the verification operation for MacVerifyRequest.mac over MacVerifyRequest.data was successful.',
      }),
    ),
    verifiedDataCrc32c: t.Optional(
      t.Boolean({
        description:
          "Integrity verification field. A flag indicating whether MacVerifyRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacVerifyRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacVerifyRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
    verifiedMacCrc32c: t.Optional(
      t.Boolean({
        description:
          "Integrity verification field. A flag indicating whether MacVerifyRequest.mac_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacVerifyRequest.mac_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacVerifyRequest.mac_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
    verifiedSuccessIntegrity: t.Optional(
      t.Boolean({
        description:
          'Integrity verification field. This value is used for the integrity verification of [MacVerifyResponse.success]. If the value of this field contradicts the value of [MacVerifyResponse.success], discard the response and perform a limited number of retries.',
      }),
    ),
  },
  { description: 'Response message for KeyManagementService.MacVerify.' },
)

export const PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const PublicKeySchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The Algorithm associated with this key.', default: undefined },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the CryptoKeyVersion public key. Provided here for verification. NOTE: This field is in Beta.',
      }),
    ),
    pem: t.Optional(
      t.String({
        description:
          'The public key, encoded in PEM format. For more information, see the [RFC 7468](https://tools.ietf.org/html/rfc7468) sections for [General Considerations](https://tools.ietf.org/html/rfc7468#section-2) and [Textual Encoding of Subject Public Key Info] (https://tools.ietf.org/html/rfc7468#section-13).',
      }),
    ),
    pemCrc32c: t.Optional(
      t.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned PublicKey.pem. An integrity check of PublicKey.pem can be performed by computing the CRC32C checksum of PublicKey.pem and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type. NOTE: This field is in Beta.',
      }),
    ),
    protectionLevel: t.Optional(
      t.UnionEnum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'], {
        description: 'The ProtectionLevel of the CryptoKeyVersion public key.',
        default: undefined,
      }),
    ),
  },
  { description: 'The public key for a given CryptoKeyVersion. Obtained via GetPublicKey.' },
)

export const RestoreCryptoKeyVersionRequestSchema = t.Object(
  {},
  { description: 'Request message for KeyManagementService.RestoreCryptoKeyVersion.' },
)

export const SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const UpdateCryptoKeyPrimaryVersionRequestSchema = t.Object(
  {
    cryptoKeyVersionId: t.Optional(
      t.String({
        description: 'Required. The id of the child CryptoKeyVersion to use as primary.',
      }),
    ),
  },
  { description: 'Request message for KeyManagementService.UpdateCryptoKeyPrimaryVersion.' },
)

export const VerifyConnectivityResponseSchema = t.Object(
  {},
  { description: 'Response message for EkmService.VerifyConnectivity.' },
)
