import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AsymmetricDecryptRequestSchema = z
  .object({
    ciphertext: z
      .string()
      .meta({
        description:
          "Required. The data encrypted with the named CryptoKeyVersion's public key using OAEP.",
      })
      .exactOptional(),
    ciphertextCrc32c: z
      .string()
      .meta({
        description:
          'Optional. An optional CRC32C checksum of the AsymmetricDecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received AsymmetricDecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricDecryptRequest.ciphertext) is equal to AsymmetricDecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for KeyManagementService.AsymmetricDecrypt.' })

export type AsymmetricDecryptRequest = z.infer<typeof AsymmetricDecryptRequestSchema>

export const AsymmetricDecryptResponseSchema = z
  .object({
    plaintext: z
      .string()
      .meta({
        description: 'The decrypted data originally encrypted with the matching public key.',
      })
      .exactOptional(),
    plaintextCrc32c: z
      .string()
      .meta({
        description:
          'Integrity verification field. A CRC32C checksum of the returned AsymmetricDecryptResponse.plaintext. An integrity check of AsymmetricDecryptResponse.plaintext can be performed by computing the CRC32C checksum of AsymmetricDecryptResponse.plaintext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({ description: 'The ProtectionLevel of the CryptoKeyVersion used in decryption.' })
      .exactOptional(),
    verifiedCiphertextCrc32c: z
      .boolean()
      .meta({
        description:
          "Integrity verification field. A flag indicating whether AsymmetricDecryptRequest.ciphertext_crc32c was received by KeyManagementService and used for the integrity verification of the ciphertext. A false value of this field indicates either that AsymmetricDecryptRequest.ciphertext_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricDecryptRequest.ciphertext_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.AsymmetricDecrypt.' })

export type AsymmetricDecryptResponse = z.infer<typeof AsymmetricDecryptResponseSchema>

export const DigestSchema = z
  .object({
    sha256: z
      .string()
      .meta({ description: 'A message digest produced with the SHA-256 algorithm.' })
      .exactOptional(),
    sha384: z
      .string()
      .meta({ description: 'A message digest produced with the SHA-384 algorithm.' })
      .exactOptional(),
    sha512: z
      .string()
      .meta({ description: 'A message digest produced with the SHA-512 algorithm.' })
      .exactOptional(),
  })
  .meta({ description: 'A Digest holds a cryptographic message digest.' })

export type Digest = z.infer<typeof DigestSchema>

export const AsymmetricSignRequestSchema = z
  .object({
    data: z
      .string()
      .meta({
        description:
          "Optional. The data to sign. It can't be supplied if AsymmetricSignRequest.digest is supplied.",
      })
      .exactOptional(),
    dataCrc32c: z
      .string()
      .meta({
        description:
          'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.data. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.data) is equal to AsymmetricSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
    digest: DigestSchema.meta({
      description:
        "Optional. The digest of the data to sign. The digest must be produced with the same digest algorithm as specified by the key version's algorithm. This field may not be supplied if AsymmetricSignRequest.data is supplied.",
    }).exactOptional(),
    digestCrc32c: z
      .string()
      .meta({
        description:
          'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.digest. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.digest using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.digest) is equal to AsymmetricSignRequest.digest_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for KeyManagementService.AsymmetricSign.' })

export type AsymmetricSignRequest = z.infer<typeof AsymmetricSignRequestSchema>

export const AsymmetricSignResponseSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The resource name of the CryptoKeyVersion used for signing. Check this field to verify that the intended resource was used for signing.',
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({ description: 'The ProtectionLevel of the CryptoKeyVersion used for signing.' })
      .exactOptional(),
    signature: z.string().meta({ description: 'The created signature.' }).exactOptional(),
    signatureCrc32c: z
      .string()
      .meta({
        description:
          'Integrity verification field. A CRC32C checksum of the returned AsymmetricSignResponse.signature. An integrity check of AsymmetricSignResponse.signature can be performed by computing the CRC32C checksum of AsymmetricSignResponse.signature and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
    verifiedDataCrc32c: z
      .boolean()
      .meta({
        description:
          "Integrity verification field. A flag indicating whether AsymmetricSignRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that AsymmetricSignRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricSignRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      })
      .exactOptional(),
    verifiedDigestCrc32c: z
      .boolean()
      .meta({
        description:
          "Integrity verification field. A flag indicating whether AsymmetricSignRequest.digest_crc32c was received by KeyManagementService and used for the integrity verification of the digest. A false value of this field indicates either that AsymmetricSignRequest.digest_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricSignRequest.digest_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.AsymmetricSign.' })

export type AsymmetricSignResponse = z.infer<typeof AsymmetricSignResponseSchema>

export const AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type AuditLogConfig = z.infer<typeof AuditLogConfigSchema>

export const AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type AuditConfig = z.infer<typeof AuditConfigSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const CertificateSchema = z
  .object({
    issuer: z
      .string()
      .meta({
        description:
          'Output only. The issuer distinguished name in RFC 2253 format. Only present if parsed is true.',
        readOnly: true,
      })
      .exactOptional(),
    notAfterTime: z
      .string()
      .meta({
        description:
          'Output only. The certificate is not valid after this time. Only present if parsed is true.',
        readOnly: true,
      })
      .exactOptional(),
    notBeforeTime: z
      .string()
      .meta({
        description:
          'Output only. The certificate is not valid before this time. Only present if parsed is true.',
        readOnly: true,
      })
      .exactOptional(),
    parsed: z
      .boolean()
      .meta({
        description: 'Output only. True if the certificate was parsed successfully.',
        readOnly: true,
      })
      .exactOptional(),
    rawDer: z
      .string()
      .meta({ description: 'Required. The raw certificate bytes in DER format.' })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({
        description:
          'Output only. The certificate serial number as a hex string. Only present if parsed is true.',
        readOnly: true,
      })
      .exactOptional(),
    sha256Fingerprint: z
      .string()
      .meta({
        description:
          'Output only. The SHA-256 certificate fingerprint as a hex string. Only present if parsed is true.',
        readOnly: true,
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'Output only. The subject distinguished name in RFC 2253 format. Only present if parsed is true.',
        readOnly: true,
      })
      .exactOptional(),
    subjectAlternativeDnsNames: z
      .array(z.string())
      .meta({
        description:
          'Output only. The subject Alternative DNS names. Only present if parsed is true.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Certificate represents an X.509 certificate used to authenticate HTTPS connections to EKM replicas.',
  })

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificateChainsSchema = z
  .object({
    caviumCerts: z
      .array(z.string())
      .meta({ description: 'Cavium certificate chain corresponding to the attestation.' })
      .exactOptional(),
    googleCardCerts: z
      .array(z.string())
      .meta({ description: 'Google card certificate chain corresponding to the attestation.' })
      .exactOptional(),
    googlePartitionCerts: z
      .array(z.string())
      .meta({ description: 'Google partition certificate chain corresponding to the attestation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Certificate chains needed to verify the attestation. Certificates in chains are PEM-encoded and are ordered based on https://tools.ietf.org/html/rfc5246#section-7.4.2.',
  })

export type CertificateChains = z.infer<typeof CertificateChainsSchema>

export const KeyOperationAttestationSchema = z
  .object({
    certChains: CertificateChainsSchema.meta({
      description: 'Output only. The certificate chains needed to validate the attestation',
      readOnly: true,
    }).exactOptional(),
    content: z
      .string()
      .meta({
        description:
          'Output only. The attestation data provided by the HSM when the key operation was performed.',
        readOnly: true,
      })
      .exactOptional(),
    format: z
      .enum(['ATTESTATION_FORMAT_UNSPECIFIED', 'CAVIUM_V1_COMPRESSED', 'CAVIUM_V2_COMPRESSED'])
      .meta({ description: 'Output only. The format of the attestation data.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an HSM-generated attestation about a key operation. For more information, see [Verifying attestations] (https://cloud.google.com/kms/docs/attest-key).',
  })

export type KeyOperationAttestation = z.infer<typeof KeyOperationAttestationSchema>

export const ExternalProtectionLevelOptionsSchema = z
  .object({
    ekmConnectionKeyPath: z
      .string()
      .meta({
        description:
          'The path to the external key material on the EKM when using EkmConnection e.g., "v0/my/key". Set this field instead of external_key_uri when using an EkmConnection.',
      })
      .exactOptional(),
    externalKeyUri: z
      .string()
      .meta({
        description: 'The URI for an external resource that this CryptoKeyVersion represents.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
  })

export type ExternalProtectionLevelOptions = z.infer<typeof ExternalProtectionLevelOptionsSchema>

export const CryptoKeyVersionSchema = z
  .object({
    algorithm: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
        readOnly: true,
      })
      .exactOptional(),
    attestation: KeyOperationAttestationSchema.meta({
      description:
        'Output only. Statement that was generated and signed by the HSM at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only provided for key versions with protection_level HSM.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which this CryptoKeyVersion was created.',
        readOnly: true,
      })
      .exactOptional(),
    destroyEventTime: z
      .string()
      .meta({
        description:
          "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
        readOnly: true,
      })
      .exactOptional(),
    destroyTime: z
      .string()
      .meta({
        description:
          "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
        readOnly: true,
      })
      .exactOptional(),
    externalDestructionFailureReason: z
      .string()
      .meta({
        description:
          'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
        readOnly: true,
      })
      .exactOptional(),
    externalProtectionLevelOptions: ExternalProtectionLevelOptionsSchema.meta({
      description:
        'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
    }).exactOptional(),
    generateTime: z
      .string()
      .meta({
        description: "Output only. The time this CryptoKeyVersion's key material was generated.",
        readOnly: true,
      })
      .exactOptional(),
    generationFailureReason: z
      .string()
      .meta({
        description:
          'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
        readOnly: true,
      })
      .exactOptional(),
    importFailureReason: z
      .string()
      .meta({
        description:
          'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
        readOnly: true,
      })
      .exactOptional(),
    importJob: z
      .string()
      .meta({
        description:
          'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
        readOnly: true,
      })
      .exactOptional(),
    importTime: z
      .string()
      .meta({
        description:
          "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name for this CryptoKeyVersion in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.',
        readOnly: true,
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({
        description:
          'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
        readOnly: true,
      })
      .exactOptional(),
    reimportEligible: z
      .boolean()
      .meta({
        description:
          'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({ description: 'The current state of the CryptoKeyVersion.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A CryptoKeyVersion represents an individual cryptographic key, and the associated key material. An ENABLED version can be used for cryptographic operations. For security reasons, the raw cryptographic key material represented by a CryptoKeyVersion can never be viewed or exported. It can only be used to encrypt, decrypt, or sign data when an authorized user or application invokes Cloud KMS.',
  })

export type CryptoKeyVersion = z.infer<typeof CryptoKeyVersionSchema>

export const CryptoKeyVersionTemplateSchema = z
  .object({
    algorithm: z
      .enum([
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
      ])
      .meta({
        description:
          'Required. Algorithm to use when creating a CryptoKeyVersion based on this template. For backwards compatibility, GOOGLE_SYMMETRIC_ENCRYPTION is implied if both this field is omitted and CryptoKey.purpose is ENCRYPT_DECRYPT.',
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({
        description:
          'ProtectionLevel to use when creating a CryptoKeyVersion based on this template. Immutable. Defaults to SOFTWARE.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A CryptoKeyVersionTemplate specifies the properties to use when creating a new CryptoKeyVersion, either manually with CreateCryptoKeyVersion or automatically as a result of auto-rotation.',
  })

export type CryptoKeyVersionTemplate = z.infer<typeof CryptoKeyVersionTemplateSchema>

export const CryptoKeySchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which this CryptoKey was created.',
        readOnly: true,
      })
      .exactOptional(),
    cryptoKeyBackend: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.',
      })
      .exactOptional(),
    destroyScheduledDuration: z
      .string()
      .meta({
        description:
          'Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 24 hours.',
      })
      .exactOptional(),
    importOnly: z
      .boolean()
      .meta({ description: 'Immutable. Whether this key may contain imported versions only.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.',
        readOnly: true,
      })
      .exactOptional(),
    nextRotationTime: z
      .string()
      .meta({
        description:
          'At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
      })
      .exactOptional(),
    primary: CryptoKeyVersionSchema.meta({
      description:
        'Output only. A copy of the "primary" CryptoKeyVersion that will be used by Encrypt when this CryptoKey is given in EncryptRequest.name. The CryptoKey\'s primary version can be updated via UpdateCryptoKeyPrimaryVersion. Keys with purpose ENCRYPT_DECRYPT may have a primary. For other keys, this field will be omitted.',
      readOnly: true,
    }).exactOptional(),
    purpose: z
      .enum([
        'CRYPTO_KEY_PURPOSE_UNSPECIFIED',
        'ENCRYPT_DECRYPT',
        'ASYMMETRIC_SIGN',
        'ASYMMETRIC_DECRYPT',
        'MAC',
      ])
      .meta({ description: 'Immutable. The immutable purpose of this CryptoKey.' })
      .exactOptional(),
    rotationPeriod: z
      .string()
      .meta({
        description:
          'next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
      })
      .exactOptional(),
    versionTemplate: CryptoKeyVersionTemplateSchema.meta({
      description:
        'A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A CryptoKey represents a logical key that can be used for cryptographic operations. A CryptoKey is made up of zero or more versions, which represent the actual key material used in cryptographic operations.',
  })

export type CryptoKey = z.infer<typeof CryptoKeySchema>

export const DecryptRequestSchema = z
  .object({
    additionalAuthenticatedData: z
      .string()
      .meta({
        description:
          'Optional. Optional data that must match the data originally supplied in EncryptRequest.additional_authenticated_data.',
      })
      .exactOptional(),
    additionalAuthenticatedDataCrc32c: z
      .string()
      .meta({
        description:
          'Optional. An optional CRC32C checksum of the DecryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.additional_authenticated_data) is equal to DecryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
    ciphertext: z
      .string()
      .meta({
        description:
          'Required. The encrypted data originally returned in EncryptResponse.ciphertext.',
      })
      .exactOptional(),
    ciphertextCrc32c: z
      .string()
      .meta({
        description:
          'Optional. An optional CRC32C checksum of the DecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.ciphertext) is equal to DecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for KeyManagementService.Decrypt.' })

export type DecryptRequest = z.infer<typeof DecryptRequestSchema>

export const DecryptResponseSchema = z
  .object({
    plaintext: z
      .string()
      .meta({ description: 'The decrypted data originally supplied in EncryptRequest.plaintext.' })
      .exactOptional(),
    plaintextCrc32c: z
      .string()
      .meta({
        description:
          'Integrity verification field. A CRC32C checksum of the returned DecryptResponse.plaintext. An integrity check of DecryptResponse.plaintext can be performed by computing the CRC32C checksum of DecryptResponse.plaintext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: receiving this response message indicates that KeyManagementService is able to successfully decrypt the ciphertext. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({ description: 'The ProtectionLevel of the CryptoKeyVersion used in decryption.' })
      .exactOptional(),
    usedPrimary: z
      .boolean()
      .meta({ description: 'Whether the Decryption was performed using the primary key version.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.Decrypt.' })

export type DecryptResponse = z.infer<typeof DecryptResponseSchema>

export const DestroyCryptoKeyVersionRequestSchema = z
  .object({})
  .meta({ description: 'Request message for KeyManagementService.DestroyCryptoKeyVersion.' })

export type DestroyCryptoKeyVersionRequest = z.infer<typeof DestroyCryptoKeyVersionRequestSchema>

export const EkmConfigSchema = z
  .object({
    defaultEkmConnection: z
      .string()
      .meta({
        description:
          'Optional. Resource name of the default EkmConnection. Setting this field to the empty string removes the default.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name for the EkmConfig in the format `projects/*/locations/*/ekmConfig`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An EkmConfig is a singleton resource that represents configuration parameters that apply to all CryptoKeys and CryptoKeyVersions with a ProtectionLevel of EXTERNAL_VPC in a given project and location.',
  })

export type EkmConfig = z.infer<typeof EkmConfigSchema>

export const ServiceResolverSchema = z
  .object({
    endpointFilter: z
      .string()
      .meta({
        description:
          'Optional. The filter applied to the endpoints of the resolved service. If no filter is specified, all endpoints will be considered. An endpoint will be chosen arbitrarily from the filtered list for each request. For endpoint filter syntax and examples, see https://cloud.google.com/service-directory/docs/reference/rpc/google.cloud.servicedirectory.v1#resolveservicerequest.',
      })
      .exactOptional(),
    hostname: z
      .string()
      .meta({
        description: 'Required. The hostname of the EKM replica used at TLS and HTTP layers.',
      })
      .exactOptional(),
    serverCertificates: z
      .array(CertificateSchema)
      .meta({
        description:
          'Required. A list of leaf server certificates used to authenticate HTTPS connections to the EKM replica. Currently, a maximum of 10 Certificate is supported.',
      })
      .exactOptional(),
    serviceDirectoryService: z
      .string()
      .meta({
        description:
          'Required. The resource name of the Service Directory service pointing to an EKM replica, in the format `projects/*/locations/*/namespaces/*/services/*`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A ServiceResolver represents an EKM replica that can be reached within an EkmConnection.',
  })

export type ServiceResolver = z.infer<typeof ServiceResolverSchema>

export const EkmConnectionSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the EkmConnection was created.',
        readOnly: true,
      })
      .exactOptional(),
    cryptoSpacePath: z
      .string()
      .meta({
        description:
          'Optional. Identifies the EKM Crypto Space that this EkmConnection maps to. Note: This field is required if KeyManagementMode is CLOUD_KMS.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({ description: 'Optional. Etag of the currently stored EkmConnection.' })
      .exactOptional(),
    keyManagementMode: z
      .enum(['KEY_MANAGEMENT_MODE_UNSPECIFIED', 'MANUAL', 'CLOUD_KMS'])
      .meta({
        description:
          'Optional. Describes who can perform control plane operations on the EKM. If unset, this defaults to MANUAL.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name for the EkmConnection in the format `projects/*/locations/*/ekmConnections/*`.',
        readOnly: true,
      })
      .exactOptional(),
    serviceResolvers: z
      .array(ServiceResolverSchema)
      .meta({
        description:
          'A list of ServiceResolvers where the EKM can be reached. There should be one ServiceResolver per EKM replica. Currently, only a single ServiceResolver is supported.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An EkmConnection represents an individual EKM connection. It can be used for creating CryptoKeys and CryptoKeyVersions with a ProtectionLevel of EXTERNAL_VPC, as well as performing cryptographic operations using keys created within the EkmConnection.',
  })

export type EkmConnection = z.infer<typeof EkmConnectionSchema>

export const EncryptRequestSchema = z
  .object({
    additionalAuthenticatedData: z
      .string()
      .meta({
        description:
          "Optional. Optional data that, if specified, must also be provided during decryption through DecryptRequest.additional_authenticated_data. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys the AAD must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
      })
      .exactOptional(),
    additionalAuthenticatedDataCrc32c: z
      .string()
      .meta({
        description:
          'Optional. An optional CRC32C checksum of the EncryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.additional_authenticated_data) is equal to EncryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
    plaintext: z
      .string()
      .meta({
        description:
          "Required. The data to encrypt. Must be no larger than 64KiB. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys, the plaintext must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
      })
      .exactOptional(),
    plaintextCrc32c: z
      .string()
      .meta({
        description:
          'Optional. An optional CRC32C checksum of the EncryptRequest.plaintext. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.plaintext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.plaintext) is equal to EncryptRequest.plaintext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for KeyManagementService.Encrypt.' })

export type EncryptRequest = z.infer<typeof EncryptRequestSchema>

export const EncryptResponseSchema = z
  .object({
    ciphertext: z.string().meta({ description: 'The encrypted data.' }).exactOptional(),
    ciphertextCrc32c: z
      .string()
      .meta({
        description:
          'Integrity verification field. A CRC32C checksum of the returned EncryptResponse.ciphertext. An integrity check of EncryptResponse.ciphertext can be performed by computing the CRC32C checksum of EncryptResponse.ciphertext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the CryptoKeyVersion used in encryption. Check this field to verify that the intended resource was used for encryption.',
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({ description: 'The ProtectionLevel of the CryptoKeyVersion used in encryption.' })
      .exactOptional(),
    verifiedAdditionalAuthenticatedDataCrc32c: z
      .boolean()
      .meta({
        description:
          "Integrity verification field. A flag indicating whether EncryptRequest.additional_authenticated_data_crc32c was received by KeyManagementService and used for the integrity verification of the AAD. A false value of this field indicates either that EncryptRequest.additional_authenticated_data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set EncryptRequest.additional_authenticated_data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      })
      .exactOptional(),
    verifiedPlaintextCrc32c: z
      .boolean()
      .meta({
        description:
          "Integrity verification field. A flag indicating whether EncryptRequest.plaintext_crc32c was received by KeyManagementService and used for the integrity verification of the plaintext. A false value of this field indicates either that EncryptRequest.plaintext_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set EncryptRequest.plaintext_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.Encrypt.' })

export type EncryptResponse = z.infer<typeof EncryptResponseSchema>

export const GenerateRandomBytesRequestSchema = z
  .object({
    lengthBytes: z
      .int32()
      .meta({
        description:
          'The length in bytes of the amount of randomness to retrieve. Minimum 8 bytes, maximum 1024 bytes.',
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({
        description:
          'The ProtectionLevel to use when generating the random data. Currently, only HSM protection level is supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for KeyManagementService.GenerateRandomBytes.' })

export type GenerateRandomBytesRequest = z.infer<typeof GenerateRandomBytesRequestSchema>

export const GenerateRandomBytesResponseSchema = z
  .object({
    data: z.string().meta({ description: 'The generated data.' }).exactOptional(),
    dataCrc32c: z
      .string()
      .meta({
        description:
          'Integrity verification field. A CRC32C checksum of the returned GenerateRandomBytesResponse.data. An integrity check of GenerateRandomBytesResponse.data can be performed by computing the CRC32C checksum of GenerateRandomBytesResponse.data and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.GenerateRandomBytes.' })

export type GenerateRandomBytesResponse = z.infer<typeof GenerateRandomBytesResponseSchema>

export const ImportCryptoKeyVersionRequestSchema = z
  .object({
    algorithm: z
      .enum([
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
      ])
      .meta({
        description:
          'Required. The algorithm of the key being imported. This does not need to match the version_template of the CryptoKey this version imports into.',
      })
      .exactOptional(),
    cryptoKeyVersion: z
      .string()
      .meta({
        description:
          'Optional. The optional name of an existing CryptoKeyVersion to target for an import operation. If this field is not present, a new CryptoKeyVersion containing the supplied key material is created. If this field is present, the supplied key material is imported into the existing CryptoKeyVersion. To import into an existing CryptoKeyVersion, the CryptoKeyVersion must be a child of ImportCryptoKeyVersionRequest.parent, have been previously created via ImportCryptoKeyVersion, and be in DESTROYED or IMPORT_FAILED state. The key material and algorithm must match the previous CryptoKeyVersion exactly if the CryptoKeyVersion has ever contained key material.',
      })
      .exactOptional(),
    importJob: z
      .string()
      .meta({
        description: 'Required. The name of the ImportJob that was used to wrap this key material.',
      })
      .exactOptional(),
    rsaAesWrappedKey: z
      .string()
      .meta({
        description:
          'Optional. This field has the same meaning as wrapped_key. Prefer to use that field in new work. Either that field or this field (but not both) must be specified.',
      })
      .exactOptional(),
    wrappedKey: z
      .string()
      .meta({
        description:
          'Optional. The wrapped key material to import. Before wrapping, key material must be formatted. If importing symmetric key material, the expected key material format is plain bytes. If importing asymmetric key material, the expected key material format is PKCS#8-encoded DER (the PrivateKeyInfo structure from RFC 5208). When wrapping with import methods (RSA_OAEP_3072_SHA1_AES_256 or RSA_OAEP_4096_SHA1_AES_256 or RSA_OAEP_3072_SHA256_AES_256 or RSA_OAEP_4096_SHA256_AES_256), this field must contain the concatenation of: 1. An ephemeral AES-256 wrapping key wrapped with the public_key using RSAES-OAEP with SHA-1/SHA-256, MGF1 with SHA-1/SHA-256, and an empty label. 2. The formatted key to be imported, wrapped with the ephemeral AES-256 key using AES-KWP (RFC 5649). This format is the same as the format produced by PKCS#11 mechanism CKM_RSA_AES_KEY_WRAP. When wrapping with import methods (RSA_OAEP_3072_SHA256 or RSA_OAEP_4096_SHA256), this field must contain the formatted key to be imported, wrapped with the public_key using RSAES-OAEP with SHA-256, MGF1 with SHA-256, and an empty label.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for KeyManagementService.ImportCryptoKeyVersion.' })

export type ImportCryptoKeyVersionRequest = z.infer<typeof ImportCryptoKeyVersionRequestSchema>

export const WrappingPublicKeySchema = z
  .object({
    pem: z
      .string()
      .meta({
        description:
          'The public key, encoded in PEM format. For more information, see the [RFC 7468](https://tools.ietf.org/html/rfc7468) sections for [General Considerations](https://tools.ietf.org/html/rfc7468#section-2) and [Textual Encoding of Subject Public Key Info] (https://tools.ietf.org/html/rfc7468#section-13).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The public key component of the wrapping key. For details of the type of key this public key corresponds to, see the ImportMethod.',
  })

export type WrappingPublicKey = z.infer<typeof WrappingPublicKeySchema>

export const ImportJobSchema = z
  .object({
    attestation: KeyOperationAttestationSchema.meta({
      description:
        'Output only. Statement that was generated and signed by the key creator (for example, an HSM) at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only present if the chosen ImportMethod is one with a protection level of HSM.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which this ImportJob was created.',
        readOnly: true,
      })
      .exactOptional(),
    expireEventTime: z
      .string()
      .meta({
        description:
          'Output only. The time this ImportJob expired. Only present if state is EXPIRED.',
        readOnly: true,
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which this ImportJob is scheduled for expiration and can no longer be used to import key material.',
        readOnly: true,
      })
      .exactOptional(),
    generateTime: z
      .string()
      .meta({
        description: "Output only. The time this ImportJob's key material was generated.",
        readOnly: true,
      })
      .exactOptional(),
    importMethod: z
      .enum([
        'IMPORT_METHOD_UNSPECIFIED',
        'RSA_OAEP_3072_SHA1_AES_256',
        'RSA_OAEP_4096_SHA1_AES_256',
        'RSA_OAEP_3072_SHA256_AES_256',
        'RSA_OAEP_4096_SHA256_AES_256',
        'RSA_OAEP_3072_SHA256',
        'RSA_OAEP_4096_SHA256',
      ])
      .meta({
        description:
          'Required. Immutable. The wrapping method to be used for incoming key material.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name for this ImportJob in the format `projects/*/locations/*/keyRings/*/importJobs/*`.',
        readOnly: true,
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({
        description:
          'Required. Immutable. The protection level of the ImportJob. This must match the protection_level of the version_template on the CryptoKey you attempt to import into.',
      })
      .exactOptional(),
    publicKey: WrappingPublicKeySchema.meta({
      description:
        'Output only. The public key with which to wrap key material prior to import. Only returned if state is ACTIVE.',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['IMPORT_JOB_STATE_UNSPECIFIED', 'PENDING_GENERATION', 'ACTIVE', 'EXPIRED'])
      .meta({
        description:
          'Output only. The current state of the ImportJob, indicating if it can be used.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An ImportJob can be used to create CryptoKeys and CryptoKeyVersions using pre-existing key material, generated outside of Cloud KMS. When an ImportJob is created, Cloud KMS will generate a "wrapping key", which is a public/private key pair. You use the wrapping key to encrypt (also known as wrap) the pre-existing key material to protect it during the import process. The nature of the wrapping key depends on the choice of import_method. When the wrapping key generation is complete, the state will be set to ACTIVE and the public_key can be fetched. The fetched public key can then be used to wrap your pre-existing key material. Once the key material is wrapped, it can be imported into a new CryptoKeyVersion in an existing CryptoKey by calling ImportCryptoKeyVersion. Multiple CryptoKeyVersions can be imported with a single ImportJob. Cloud KMS uses the private key portion of the wrapping key to unwrap the key material. Only Cloud KMS has access to the private key. An ImportJob expires 3 days after it is created. Once expired, Cloud KMS will no longer be able to import or unwrap any key material that was wrapped with the ImportJob\'s public key. For more information, see [Importing a key](https://cloud.google.com/kms/docs/importing-a-key).',
  })

export type ImportJob = z.infer<typeof ImportJobSchema>

export const KeyRingSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which this KeyRing was created.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name for the KeyRing in the format `projects/*/locations/*/keyRings/*`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A KeyRing is a toplevel logical grouping of CryptoKeys.' })

export type KeyRing = z.infer<typeof KeyRingSchema>

export const ListCryptoKeyVersionsResponseSchema = z
  .object({
    cryptoKeyVersions: z
      .array(CryptoKeyVersionSchema)
      .meta({ description: 'The list of CryptoKeyVersions.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in ListCryptoKeyVersionsRequest.page_token to retrieve the next page of results.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total number of CryptoKeyVersions that matched the query.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.ListCryptoKeyVersions.' })

export type ListCryptoKeyVersionsResponse = z.infer<typeof ListCryptoKeyVersionsResponseSchema>

export const ListCryptoKeysResponseSchema = z
  .object({
    cryptoKeys: z
      .array(CryptoKeySchema)
      .meta({ description: 'The list of CryptoKeys.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in ListCryptoKeysRequest.page_token to retrieve the next page of results.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total number of CryptoKeys that matched the query.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.ListCryptoKeys.' })

export type ListCryptoKeysResponse = z.infer<typeof ListCryptoKeysResponseSchema>

export const ListEkmConnectionsResponseSchema = z
  .object({
    ekmConnections: z
      .array(EkmConnectionSchema)
      .meta({ description: 'The list of EkmConnections.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in ListEkmConnectionsRequest.page_token to retrieve the next page of results.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total number of EkmConnections that matched the query.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for EkmService.ListEkmConnections.' })

export type ListEkmConnectionsResponse = z.infer<typeof ListEkmConnectionsResponseSchema>

export const ListImportJobsResponseSchema = z
  .object({
    importJobs: z
      .array(ImportJobSchema)
      .meta({ description: 'The list of ImportJobs.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in ListImportJobsRequest.page_token to retrieve the next page of results.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total number of ImportJobs that matched the query.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.ListImportJobs.' })

export type ListImportJobsResponse = z.infer<typeof ListImportJobsResponseSchema>

export const ListKeyRingsResponseSchema = z
  .object({
    keyRings: z.array(KeyRingSchema).meta({ description: 'The list of KeyRings.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in ListKeyRingsRequest.page_token to retrieve the next page of results.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total number of KeyRings that matched the query.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.ListKeyRings.' })

export type ListKeyRingsResponse = z.infer<typeof ListKeyRingsResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const LocationMetadataSchema = z
  .object({
    ekmAvailable: z
      .boolean()
      .meta({
        description:
          'Indicates whether CryptoKeys with protection_level EXTERNAL can be created in this location.',
      })
      .exactOptional(),
    hsmAvailable: z
      .boolean()
      .meta({
        description:
          'Indicates whether CryptoKeys with protection_level HSM can be created in this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Cloud KMS metadata for the given google.cloud.location.Location.' })

export type LocationMetadata = z.infer<typeof LocationMetadataSchema>

export const MacSignRequestSchema = z
  .object({
    data: z
      .string()
      .meta({
        description:
          'Required. The data to sign. The MAC tag is computed over this data field based on the specific algorithm.',
      })
      .exactOptional(),
    dataCrc32c: z
      .string()
      .meta({
        description:
          'Optional. An optional CRC32C checksum of the MacSignRequest.data. If specified, KeyManagementService will verify the integrity of the received MacSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacSignRequest.data) is equal to MacSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for KeyManagementService.MacSign.' })

export type MacSignRequest = z.infer<typeof MacSignRequestSchema>

export const MacSignResponseSchema = z
  .object({
    mac: z.string().meta({ description: 'The created signature.' }).exactOptional(),
    macCrc32c: z
      .string()
      .meta({
        description:
          'Integrity verification field. A CRC32C checksum of the returned MacSignResponse.mac. An integrity check of MacSignResponse.mac can be performed by computing the CRC32C checksum of MacSignResponse.mac and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the CryptoKeyVersion used for signing. Check this field to verify that the intended resource was used for signing.',
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({ description: 'The ProtectionLevel of the CryptoKeyVersion used for signing.' })
      .exactOptional(),
    verifiedDataCrc32c: z
      .boolean()
      .meta({
        description:
          "Integrity verification field. A flag indicating whether MacSignRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacSignRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacSignRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.MacSign.' })

export type MacSignResponse = z.infer<typeof MacSignResponseSchema>

export const MacVerifyRequestSchema = z
  .object({
    data: z
      .string()
      .meta({
        description:
          'Required. The data used previously as a MacSignRequest.data to generate the MAC tag.',
      })
      .exactOptional(),
    dataCrc32c: z
      .string()
      .meta({
        description:
          'Optional. An optional CRC32C checksum of the MacVerifyRequest.data. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.data) is equal to MacVerifyRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
    mac: z.string().meta({ description: 'Required. The signature to verify.' }).exactOptional(),
    macCrc32c: z
      .string()
      .meta({
        description:
          'Optional. An optional CRC32C checksum of the MacVerifyRequest.mac. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.mac using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.tag) is equal to MacVerifyRequest.mac_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for KeyManagementService.MacVerify.' })

export type MacVerifyRequest = z.infer<typeof MacVerifyRequestSchema>

export const MacVerifyResponseSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The resource name of the CryptoKeyVersion used for verification. Check this field to verify that the intended resource was used for verification.',
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({ description: 'The ProtectionLevel of the CryptoKeyVersion used for verification.' })
      .exactOptional(),
    success: z
      .boolean()
      .meta({
        description:
          'This field indicates whether or not the verification operation for MacVerifyRequest.mac over MacVerifyRequest.data was successful.',
      })
      .exactOptional(),
    verifiedDataCrc32c: z
      .boolean()
      .meta({
        description:
          "Integrity verification field. A flag indicating whether MacVerifyRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacVerifyRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacVerifyRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      })
      .exactOptional(),
    verifiedMacCrc32c: z
      .boolean()
      .meta({
        description:
          "Integrity verification field. A flag indicating whether MacVerifyRequest.mac_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacVerifyRequest.mac_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacVerifyRequest.mac_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      })
      .exactOptional(),
    verifiedSuccessIntegrity: z
      .boolean()
      .meta({
        description:
          'Integrity verification field. This value is used for the integrity verification of [MacVerifyResponse.success]. If the value of this field contradicts the value of [MacVerifyResponse.success], discard the response and perform a limited number of retries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyManagementService.MacVerify.' })

export type MacVerifyResponse = z.infer<typeof MacVerifyResponseSchema>

export const PolicySchema = z
  .object({
    auditConfigs: z
      .array(AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const PublicKeySchema = z
  .object({
    algorithm: z
      .enum([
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
      ])
      .meta({ description: 'The Algorithm associated with this key.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the CryptoKeyVersion public key. Provided here for verification. NOTE: This field is in Beta.',
      })
      .exactOptional(),
    pem: z
      .string()
      .meta({
        description:
          'The public key, encoded in PEM format. For more information, see the [RFC 7468](https://tools.ietf.org/html/rfc7468) sections for [General Considerations](https://tools.ietf.org/html/rfc7468#section-2) and [Textual Encoding of Subject Public Key Info] (https://tools.ietf.org/html/rfc7468#section-13).',
      })
      .exactOptional(),
    pemCrc32c: z
      .string()
      .meta({
        description:
          'Integrity verification field. A CRC32C checksum of the returned PublicKey.pem. An integrity check of PublicKey.pem can be performed by computing the CRC32C checksum of PublicKey.pem and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type. NOTE: This field is in Beta.',
      })
      .exactOptional(),
    protectionLevel: z
      .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
      .meta({ description: 'The ProtectionLevel of the CryptoKeyVersion public key.' })
      .exactOptional(),
  })
  .meta({ description: 'The public key for a given CryptoKeyVersion. Obtained via GetPublicKey.' })

export type PublicKey = z.infer<typeof PublicKeySchema>

export const RestoreCryptoKeyVersionRequestSchema = z
  .object({})
  .meta({ description: 'Request message for KeyManagementService.RestoreCryptoKeyVersion.' })

export type RestoreCryptoKeyVersionRequest = z.infer<typeof RestoreCryptoKeyVersionRequestSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const UpdateCryptoKeyPrimaryVersionRequestSchema = z
  .object({
    cryptoKeyVersionId: z
      .string()
      .meta({ description: 'Required. The id of the child CryptoKeyVersion to use as primary.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for KeyManagementService.UpdateCryptoKeyPrimaryVersion.' })

export type UpdateCryptoKeyPrimaryVersionRequest = z.infer<
  typeof UpdateCryptoKeyPrimaryVersionRequestSchema
>

export const VerifyConnectivityResponseSchema = z
  .object({})
  .meta({ description: 'Response message for EkmService.VerifyConnectivity.' })

export type VerifyConnectivityResponse = z.infer<typeof VerifyConnectivityResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GenerateRandomBytesRequestSchema,
  response: GenerateRandomBytesResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ImportJobSchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: CryptoKeyVersionSchema,
  response: CryptoKeyVersionSchema,
})

export const getV1NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const getV1NamePublicKeyHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PublicKeySchema,
})

export const postV1NameAsymmetricDecryptHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AsymmetricDecryptRequestSchema,
  response: AsymmetricDecryptResponseSchema,
})

export const postV1NameAsymmetricSignHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AsymmetricSignRequestSchema,
  response: AsymmetricSignResponseSchema,
})

export const postV1NameDecryptHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DecryptRequestSchema,
  response: DecryptResponseSchema,
})

export const postV1NameDestroyHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DestroyCryptoKeyVersionRequestSchema,
  response: CryptoKeyVersionSchema,
})

export const postV1NameEncryptHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EncryptRequestSchema,
  response: EncryptResponseSchema,
})

export const postV1NameMacSignHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: MacSignRequestSchema,
  response: MacSignResponseSchema,
})

export const postV1NameMacVerifyHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: MacVerifyRequestSchema,
  response: MacVerifyResponseSchema,
})

export const postV1NameRestoreHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RestoreCryptoKeyVersionRequestSchema,
  response: CryptoKeyVersionSchema,
})

export const postV1NameUpdatePrimaryVersionHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UpdateCryptoKeyPrimaryVersionRequestSchema,
  response: CryptoKeySchema,
})

export const getV1NameVerifyConnectivityHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: VerifyConnectivityResponseSchema,
})

export const getV1ParentCryptoKeyVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED', 'FULL']).exactOptional(),
  }),
  response: ListCryptoKeyVersionsResponseSchema,
})

export const postV1ParentCryptoKeyVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CryptoKeyVersionSchema,
  response: CryptoKeyVersionSchema,
})

export const postV1ParentCryptoKeyVersionsImportHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ImportCryptoKeyVersionRequestSchema,
  response: CryptoKeyVersionSchema,
})

export const getV1ParentCryptoKeysHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    versionView: z.enum(['CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED', 'FULL']).exactOptional(),
  }),
  response: ListCryptoKeysResponseSchema,
})

export const postV1ParentCryptoKeysHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    cryptoKeyId: z.string().exactOptional(),
    skipInitialVersionCreation: z.stringbool().exactOptional(),
  }),
  json: CryptoKeySchema,
  response: CryptoKeySchema,
})

export const getV1ParentEkmConnectionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListEkmConnectionsResponseSchema,
})

export const postV1ParentEkmConnectionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ekmConnectionId: z.string().exactOptional(),
  }),
  json: EkmConnectionSchema,
  response: EkmConnectionSchema,
})

export const getV1ParentImportJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListImportJobsResponseSchema,
})

export const postV1ParentImportJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    importJobId: z.string().exactOptional(),
  }),
  json: ImportJobSchema,
  response: ImportJobSchema,
})

export const getV1ParentKeyRingsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListKeyRingsResponseSchema,
})

export const postV1ParentKeyRingsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    keyRingId: z.string().exactOptional(),
  }),
  json: KeyRingSchema,
  response: KeyRingSchema,
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
