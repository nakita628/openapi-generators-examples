import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AsymmetricDecryptRequestSchema = Type.Object(
  {
    ciphertext: Type.Optional(
      Type.String({
        description:
          "Required. The data encrypted with the named CryptoKeyVersion's public key using OAEP.",
      }),
    ),
    ciphertextCrc32c: Type.Optional(
      Type.String({
        description:
          'Optional. An optional CRC32C checksum of the AsymmetricDecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received AsymmetricDecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricDecryptRequest.ciphertext) is equal to AsymmetricDecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  {
    ref: 'AsymmetricDecryptRequest',
    description: 'Request message for KeyManagementService.AsymmetricDecrypt.',
  },
)

export type AsymmetricDecryptRequest = Static<typeof AsymmetricDecryptRequestSchema>

export const AsymmetricDecryptResponseSchema = Type.Object(
  {
    plaintext: Type.Optional(
      Type.String({
        description: 'The decrypted data originally encrypted with the matching public key.',
      }),
    ),
    plaintextCrc32c: Type.Optional(
      Type.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned AsymmetricDecryptResponse.plaintext. An integrity check of AsymmetricDecryptResponse.plaintext can be performed by computing the CRC32C checksum of AsymmetricDecryptResponse.plaintext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        { description: 'The ProtectionLevel of the CryptoKeyVersion used in decryption.' },
      ),
    ),
    verifiedCiphertextCrc32c: Type.Optional(
      Type.Boolean({
        description:
          "Integrity verification field. A flag indicating whether AsymmetricDecryptRequest.ciphertext_crc32c was received by KeyManagementService and used for the integrity verification of the ciphertext. A false value of this field indicates either that AsymmetricDecryptRequest.ciphertext_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricDecryptRequest.ciphertext_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
  },
  {
    ref: 'AsymmetricDecryptResponse',
    description: 'Response message for KeyManagementService.AsymmetricDecrypt.',
  },
)

export type AsymmetricDecryptResponse = Static<typeof AsymmetricDecryptResponseSchema>

export const DigestSchema = Type.Object(
  {
    sha256: Type.Optional(
      Type.String({ description: 'A message digest produced with the SHA-256 algorithm.' }),
    ),
    sha384: Type.Optional(
      Type.String({ description: 'A message digest produced with the SHA-384 algorithm.' }),
    ),
    sha512: Type.Optional(
      Type.String({ description: 'A message digest produced with the SHA-512 algorithm.' }),
    ),
  },
  { ref: 'Digest', description: 'A Digest holds a cryptographic message digest.' },
)

export type Digest = Static<typeof DigestSchema>

export const AsymmetricSignRequestSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({
        description:
          "Optional. The data to sign. It can't be supplied if AsymmetricSignRequest.digest is supplied.",
      }),
    ),
    dataCrc32c: Type.Optional(
      Type.String({
        description:
          'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.data. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.data) is equal to AsymmetricSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    digest: Type.Optional(DigestSchema),
    digestCrc32c: Type.Optional(
      Type.String({
        description:
          'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.digest. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.digest using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.digest) is equal to AsymmetricSignRequest.digest_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  {
    ref: 'AsymmetricSignRequest',
    description: 'Request message for KeyManagementService.AsymmetricSign.',
  },
)

export type AsymmetricSignRequest = Static<typeof AsymmetricSignRequestSchema>

export const AsymmetricSignResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the CryptoKeyVersion used for signing. Check this field to verify that the intended resource was used for signing.',
      }),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        { description: 'The ProtectionLevel of the CryptoKeyVersion used for signing.' },
      ),
    ),
    signature: Type.Optional(Type.String({ description: 'The created signature.' })),
    signatureCrc32c: Type.Optional(
      Type.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned AsymmetricSignResponse.signature. An integrity check of AsymmetricSignResponse.signature can be performed by computing the CRC32C checksum of AsymmetricSignResponse.signature and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    verifiedDataCrc32c: Type.Optional(
      Type.Boolean({
        description:
          "Integrity verification field. A flag indicating whether AsymmetricSignRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that AsymmetricSignRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricSignRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
    verifiedDigestCrc32c: Type.Optional(
      Type.Boolean({
        description:
          "Integrity verification field. A flag indicating whether AsymmetricSignRequest.digest_crc32c was received by KeyManagementService and used for the integrity verification of the digest. A false value of this field indicates either that AsymmetricSignRequest.digest_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set AsymmetricSignRequest.digest_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
  },
  {
    ref: 'AsymmetricSignResponse',
    description: 'Response message for KeyManagementService.AsymmetricSign.',
  },
)

export type AsymmetricSignResponse = Static<typeof AsymmetricSignResponseSchema>

export const AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type AuditLogConfig = Static<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const CertificateSchema = Type.Object(
  {
    issuer: Type.Optional(
      Type.String({
        description:
          'Output only. The issuer distinguished name in RFC 2253 format. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    notAfterTime: Type.Optional(
      Type.String({
        description:
          'Output only. The certificate is not valid after this time. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    notBeforeTime: Type.Optional(
      Type.String({
        description:
          'Output only. The certificate is not valid before this time. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    parsed: Type.Optional(
      Type.Boolean({
        description: 'Output only. True if the certificate was parsed successfully.',
        readOnly: true,
      }),
    ),
    rawDer: Type.Optional(
      Type.String({ description: 'Required. The raw certificate bytes in DER format.' }),
    ),
    serialNumber: Type.Optional(
      Type.String({
        description:
          'Output only. The certificate serial number as a hex string. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    sha256Fingerprint: Type.Optional(
      Type.String({
        description:
          'Output only. The SHA-256 certificate fingerprint as a hex string. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description:
          'Output only. The subject distinguished name in RFC 2253 format. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
    subjectAlternativeDnsNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The subject Alternative DNS names. Only present if parsed is true.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Certificate',
    description:
      'A Certificate represents an X.509 certificate used to authenticate HTTPS connections to EKM replicas.',
  },
)

export type Certificate = Static<typeof CertificateSchema>

export const CertificateChainsSchema = Type.Object(
  {
    caviumCerts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Cavium certificate chain corresponding to the attestation.',
      }),
    ),
    googleCardCerts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Google card certificate chain corresponding to the attestation.',
      }),
    ),
    googlePartitionCerts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Google partition certificate chain corresponding to the attestation.',
      }),
    ),
  },
  {
    ref: 'CertificateChains',
    description:
      'Certificate chains needed to verify the attestation. Certificates in chains are PEM-encoded and are ordered based on https://tools.ietf.org/html/rfc5246#section-7.4.2.',
  },
)

export type CertificateChains = Static<typeof CertificateChainsSchema>

export const KeyOperationAttestationSchema = Type.Object(
  {
    certChains: Type.Optional(CertificateChainsSchema),
    content: Type.Optional(
      Type.String({
        description:
          'Output only. The attestation data provided by the HSM when the key operation was performed.',
        readOnly: true,
      }),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTESTATION_FORMAT_UNSPECIFIED'),
          Type.Literal('CAVIUM_V1_COMPRESSED'),
          Type.Literal('CAVIUM_V2_COMPRESSED'),
        ],
        { description: 'Output only. The format of the attestation data.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'KeyOperationAttestation',
    description:
      'Contains an HSM-generated attestation about a key operation. For more information, see [Verifying attestations] (https://cloud.google.com/kms/docs/attest-key).',
  },
)

export type KeyOperationAttestation = Static<typeof KeyOperationAttestationSchema>

export const ExternalProtectionLevelOptionsSchema = Type.Object(
  {
    ekmConnectionKeyPath: Type.Optional(
      Type.String({
        description:
          'The path to the external key material on the EKM when using EkmConnection e.g., "v0/my/key". Set this field instead of external_key_uri when using an EkmConnection.',
      }),
    ),
    externalKeyUri: Type.Optional(
      Type.String({
        description: 'The URI for an external resource that this CryptoKeyVersion represents.',
      }),
    ),
  },
  {
    ref: 'ExternalProtectionLevelOptions',
    description:
      'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
  },
)

export type ExternalProtectionLevelOptions = Static<typeof ExternalProtectionLevelOptionsSchema>

export const CryptoKeyVersionSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED'),
          Type.Literal('GOOGLE_SYMMETRIC_ENCRYPTION'),
          Type.Literal('RSA_SIGN_PSS_2048_SHA256'),
          Type.Literal('RSA_SIGN_PSS_3072_SHA256'),
          Type.Literal('RSA_SIGN_PSS_4096_SHA256'),
          Type.Literal('RSA_SIGN_PSS_4096_SHA512'),
          Type.Literal('RSA_SIGN_PKCS1_2048_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_3072_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_4096_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_4096_SHA512'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_2048'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_3072'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_4096'),
          Type.Literal('RSA_DECRYPT_OAEP_2048_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_3072_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA512'),
          Type.Literal('RSA_DECRYPT_OAEP_2048_SHA1'),
          Type.Literal('RSA_DECRYPT_OAEP_3072_SHA1'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA1'),
          Type.Literal('EC_SIGN_P256_SHA256'),
          Type.Literal('EC_SIGN_P384_SHA384'),
          Type.Literal('EC_SIGN_SECP256K1_SHA256'),
          Type.Literal('HMAC_SHA256'),
          Type.Literal('HMAC_SHA1'),
          Type.Literal('HMAC_SHA384'),
          Type.Literal('HMAC_SHA512'),
          Type.Literal('HMAC_SHA224'),
          Type.Literal('EXTERNAL_SYMMETRIC_ENCRYPTION'),
        ],
        {
          description:
            'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
          readOnly: true,
        },
      ),
    ),
    attestation: Type.Optional(KeyOperationAttestationSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this CryptoKeyVersion was created.',
        readOnly: true,
      }),
    ),
    destroyEventTime: Type.Optional(
      Type.String({
        description:
          "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
        readOnly: true,
      }),
    ),
    destroyTime: Type.Optional(
      Type.String({
        description:
          "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
        readOnly: true,
      }),
    ),
    externalDestructionFailureReason: Type.Optional(
      Type.String({
        description:
          'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
        readOnly: true,
      }),
    ),
    externalProtectionLevelOptions: Type.Optional(ExternalProtectionLevelOptionsSchema),
    generateTime: Type.Optional(
      Type.String({
        description: "Output only. The time this CryptoKeyVersion's key material was generated.",
        readOnly: true,
      }),
    ),
    generationFailureReason: Type.Optional(
      Type.String({
        description:
          'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
        readOnly: true,
      }),
    ),
    importFailureReason: Type.Optional(
      Type.String({
        description:
          'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
        readOnly: true,
      }),
    ),
    importJob: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
        readOnly: true,
      }),
    ),
    importTime: Type.Optional(
      Type.String({
        description:
          "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name for this CryptoKeyVersion in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.',
        readOnly: true,
      }),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        {
          description:
            'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
          readOnly: true,
        },
      ),
    ),
    reimportEligible: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('CRYPTO_KEY_VERSION_STATE_UNSPECIFIED'),
          Type.Literal('PENDING_GENERATION'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
          Type.Literal('DESTROYED'),
          Type.Literal('DESTROY_SCHEDULED'),
          Type.Literal('PENDING_IMPORT'),
          Type.Literal('IMPORT_FAILED'),
          Type.Literal('GENERATION_FAILED'),
          Type.Literal('PENDING_EXTERNAL_DESTRUCTION'),
          Type.Literal('EXTERNAL_DESTRUCTION_FAILED'),
        ],
        { description: 'The current state of the CryptoKeyVersion.' },
      ),
    ),
  },
  {
    ref: 'CryptoKeyVersion',
    description:
      'A CryptoKeyVersion represents an individual cryptographic key, and the associated key material. An ENABLED version can be used for cryptographic operations. For security reasons, the raw cryptographic key material represented by a CryptoKeyVersion can never be viewed or exported. It can only be used to encrypt, decrypt, or sign data when an authorized user or application invokes Cloud KMS.',
  },
)

export type CryptoKeyVersion = Static<typeof CryptoKeyVersionSchema>

export const CryptoKeyVersionTemplateSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED'),
          Type.Literal('GOOGLE_SYMMETRIC_ENCRYPTION'),
          Type.Literal('RSA_SIGN_PSS_2048_SHA256'),
          Type.Literal('RSA_SIGN_PSS_3072_SHA256'),
          Type.Literal('RSA_SIGN_PSS_4096_SHA256'),
          Type.Literal('RSA_SIGN_PSS_4096_SHA512'),
          Type.Literal('RSA_SIGN_PKCS1_2048_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_3072_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_4096_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_4096_SHA512'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_2048'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_3072'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_4096'),
          Type.Literal('RSA_DECRYPT_OAEP_2048_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_3072_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA512'),
          Type.Literal('RSA_DECRYPT_OAEP_2048_SHA1'),
          Type.Literal('RSA_DECRYPT_OAEP_3072_SHA1'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA1'),
          Type.Literal('EC_SIGN_P256_SHA256'),
          Type.Literal('EC_SIGN_P384_SHA384'),
          Type.Literal('EC_SIGN_SECP256K1_SHA256'),
          Type.Literal('HMAC_SHA256'),
          Type.Literal('HMAC_SHA1'),
          Type.Literal('HMAC_SHA384'),
          Type.Literal('HMAC_SHA512'),
          Type.Literal('HMAC_SHA224'),
          Type.Literal('EXTERNAL_SYMMETRIC_ENCRYPTION'),
        ],
        {
          description:
            'Required. Algorithm to use when creating a CryptoKeyVersion based on this template. For backwards compatibility, GOOGLE_SYMMETRIC_ENCRYPTION is implied if both this field is omitted and CryptoKey.purpose is ENCRYPT_DECRYPT.',
        },
      ),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        {
          description:
            'ProtectionLevel to use when creating a CryptoKeyVersion based on this template. Immutable. Defaults to SOFTWARE.',
        },
      ),
    ),
  },
  {
    ref: 'CryptoKeyVersionTemplate',
    description:
      'A CryptoKeyVersionTemplate specifies the properties to use when creating a new CryptoKeyVersion, either manually with CreateCryptoKeyVersion or automatically as a result of auto-rotation.',
  },
)

export type CryptoKeyVersionTemplate = Static<typeof CryptoKeyVersionTemplateSchema>

export const CryptoKeySchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this CryptoKey was created.',
        readOnly: true,
      }),
    ),
    cryptoKeyBackend: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.',
      }),
    ),
    destroyScheduledDuration: Type.Optional(
      Type.String({
        description:
          'Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 24 hours.',
      }),
    ),
    importOnly: Type.Optional(
      Type.Boolean({
        description: 'Immutable. Whether this key may contain imported versions only.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.',
        readOnly: true,
      }),
    ),
    nextRotationTime: Type.Optional(
      Type.String({
        description:
          'At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
      }),
    ),
    primary: Type.Optional(CryptoKeyVersionSchema),
    purpose: Type.Optional(
      Type.Union(
        [
          Type.Literal('CRYPTO_KEY_PURPOSE_UNSPECIFIED'),
          Type.Literal('ENCRYPT_DECRYPT'),
          Type.Literal('ASYMMETRIC_SIGN'),
          Type.Literal('ASYMMETRIC_DECRYPT'),
          Type.Literal('MAC'),
        ],
        { description: 'Immutable. The immutable purpose of this CryptoKey.' },
      ),
    ),
    rotationPeriod: Type.Optional(
      Type.String({
        description:
          'next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
      }),
    ),
    versionTemplate: Type.Optional(CryptoKeyVersionTemplateSchema),
  },
  {
    ref: 'CryptoKey',
    description:
      'A CryptoKey represents a logical key that can be used for cryptographic operations. A CryptoKey is made up of zero or more versions, which represent the actual key material used in cryptographic operations.',
  },
)

export type CryptoKey = Static<typeof CryptoKeySchema>

export const DecryptRequestSchema = Type.Object(
  {
    additionalAuthenticatedData: Type.Optional(
      Type.String({
        description:
          'Optional. Optional data that must match the data originally supplied in EncryptRequest.additional_authenticated_data.',
      }),
    ),
    additionalAuthenticatedDataCrc32c: Type.Optional(
      Type.String({
        description:
          'Optional. An optional CRC32C checksum of the DecryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.additional_authenticated_data) is equal to DecryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    ciphertext: Type.Optional(
      Type.String({
        description:
          'Required. The encrypted data originally returned in EncryptResponse.ciphertext.',
      }),
    ),
    ciphertextCrc32c: Type.Optional(
      Type.String({
        description:
          'Optional. An optional CRC32C checksum of the DecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.ciphertext) is equal to DecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { ref: 'DecryptRequest', description: 'Request message for KeyManagementService.Decrypt.' },
)

export type DecryptRequest = Static<typeof DecryptRequestSchema>

export const DecryptResponseSchema = Type.Object(
  {
    plaintext: Type.Optional(
      Type.String({
        description: 'The decrypted data originally supplied in EncryptRequest.plaintext.',
      }),
    ),
    plaintextCrc32c: Type.Optional(
      Type.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned DecryptResponse.plaintext. An integrity check of DecryptResponse.plaintext can be performed by computing the CRC32C checksum of DecryptResponse.plaintext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: receiving this response message indicates that KeyManagementService is able to successfully decrypt the ciphertext. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        { description: 'The ProtectionLevel of the CryptoKeyVersion used in decryption.' },
      ),
    ),
    usedPrimary: Type.Optional(
      Type.Boolean({
        description: 'Whether the Decryption was performed using the primary key version.',
      }),
    ),
  },
  { ref: 'DecryptResponse', description: 'Response message for KeyManagementService.Decrypt.' },
)

export type DecryptResponse = Static<typeof DecryptResponseSchema>

export const DestroyCryptoKeyVersionRequestSchema = Type.Object(
  {},
  {
    ref: 'DestroyCryptoKeyVersionRequest',
    description: 'Request message for KeyManagementService.DestroyCryptoKeyVersion.',
  },
)

export type DestroyCryptoKeyVersionRequest = Static<typeof DestroyCryptoKeyVersionRequestSchema>

export const EkmConfigSchema = Type.Object(
  {
    defaultEkmConnection: Type.Optional(
      Type.String({
        description:
          'Optional. Resource name of the default EkmConnection. Setting this field to the empty string removes the default.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name for the EkmConfig in the format `projects/*/locations/*/ekmConfig`.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'EkmConfig',
    description:
      'An EkmConfig is a singleton resource that represents configuration parameters that apply to all CryptoKeys and CryptoKeyVersions with a ProtectionLevel of EXTERNAL_VPC in a given project and location.',
  },
)

export type EkmConfig = Static<typeof EkmConfigSchema>

export const ServiceResolverSchema = Type.Object(
  {
    endpointFilter: Type.Optional(
      Type.String({
        description:
          'Optional. The filter applied to the endpoints of the resolved service. If no filter is specified, all endpoints will be considered. An endpoint will be chosen arbitrarily from the filtered list for each request. For endpoint filter syntax and examples, see https://cloud.google.com/service-directory/docs/reference/rpc/google.cloud.servicedirectory.v1#resolveservicerequest.',
      }),
    ),
    hostname: Type.Optional(
      Type.String({
        description: 'Required. The hostname of the EKM replica used at TLS and HTTP layers.',
      }),
    ),
    serverCertificates: Type.Optional(
      Type.Array(CertificateSchema, {
        description:
          'Required. A list of leaf server certificates used to authenticate HTTPS connections to the EKM replica. Currently, a maximum of 10 Certificate is supported.',
      }),
    ),
    serviceDirectoryService: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the Service Directory service pointing to an EKM replica, in the format `projects/*/locations/*/namespaces/*/services/*`.',
      }),
    ),
  },
  {
    ref: 'ServiceResolver',
    description:
      'A ServiceResolver represents an EKM replica that can be reached within an EkmConnection.',
  },
)

export type ServiceResolver = Static<typeof ServiceResolverSchema>

export const EkmConnectionSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the EkmConnection was created.',
        readOnly: true,
      }),
    ),
    cryptoSpacePath: Type.Optional(
      Type.String({
        description:
          'Optional. Identifies the EKM Crypto Space that this EkmConnection maps to. Note: This field is required if KeyManagementMode is CLOUD_KMS.',
      }),
    ),
    etag: Type.Optional(
      Type.String({ description: 'Optional. Etag of the currently stored EkmConnection.' }),
    ),
    keyManagementMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('KEY_MANAGEMENT_MODE_UNSPECIFIED'),
          Type.Literal('MANUAL'),
          Type.Literal('CLOUD_KMS'),
        ],
        {
          description:
            'Optional. Describes who can perform control plane operations on the EKM. If unset, this defaults to MANUAL.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name for the EkmConnection in the format `projects/*/locations/*/ekmConnections/*`.',
        readOnly: true,
      }),
    ),
    serviceResolvers: Type.Optional(
      Type.Array(ServiceResolverSchema, {
        description:
          'A list of ServiceResolvers where the EKM can be reached. There should be one ServiceResolver per EKM replica. Currently, only a single ServiceResolver is supported.',
      }),
    ),
  },
  {
    ref: 'EkmConnection',
    description:
      'An EkmConnection represents an individual EKM connection. It can be used for creating CryptoKeys and CryptoKeyVersions with a ProtectionLevel of EXTERNAL_VPC, as well as performing cryptographic operations using keys created within the EkmConnection.',
  },
)

export type EkmConnection = Static<typeof EkmConnectionSchema>

export const EncryptRequestSchema = Type.Object(
  {
    additionalAuthenticatedData: Type.Optional(
      Type.String({
        description:
          "Optional. Optional data that, if specified, must also be provided during decryption through DecryptRequest.additional_authenticated_data. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys the AAD must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
      }),
    ),
    additionalAuthenticatedDataCrc32c: Type.Optional(
      Type.String({
        description:
          'Optional. An optional CRC32C checksum of the EncryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.additional_authenticated_data) is equal to EncryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    plaintext: Type.Optional(
      Type.String({
        description:
          "Required. The data to encrypt. Must be no larger than 64KiB. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys, the plaintext must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
      }),
    ),
    plaintextCrc32c: Type.Optional(
      Type.String({
        description:
          'Optional. An optional CRC32C checksum of the EncryptRequest.plaintext. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.plaintext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.plaintext) is equal to EncryptRequest.plaintext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { ref: 'EncryptRequest', description: 'Request message for KeyManagementService.Encrypt.' },
)

export type EncryptRequest = Static<typeof EncryptRequestSchema>

export const EncryptResponseSchema = Type.Object(
  {
    ciphertext: Type.Optional(Type.String({ description: 'The encrypted data.' })),
    ciphertextCrc32c: Type.Optional(
      Type.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned EncryptResponse.ciphertext. An integrity check of EncryptResponse.ciphertext can be performed by computing the CRC32C checksum of EncryptResponse.ciphertext and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the CryptoKeyVersion used in encryption. Check this field to verify that the intended resource was used for encryption.',
      }),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        { description: 'The ProtectionLevel of the CryptoKeyVersion used in encryption.' },
      ),
    ),
    verifiedAdditionalAuthenticatedDataCrc32c: Type.Optional(
      Type.Boolean({
        description:
          "Integrity verification field. A flag indicating whether EncryptRequest.additional_authenticated_data_crc32c was received by KeyManagementService and used for the integrity verification of the AAD. A false value of this field indicates either that EncryptRequest.additional_authenticated_data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set EncryptRequest.additional_authenticated_data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
    verifiedPlaintextCrc32c: Type.Optional(
      Type.Boolean({
        description:
          "Integrity verification field. A flag indicating whether EncryptRequest.plaintext_crc32c was received by KeyManagementService and used for the integrity verification of the plaintext. A false value of this field indicates either that EncryptRequest.plaintext_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set EncryptRequest.plaintext_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
  },
  { ref: 'EncryptResponse', description: 'Response message for KeyManagementService.Encrypt.' },
)

export type EncryptResponse = Static<typeof EncryptResponseSchema>

export const GenerateRandomBytesRequestSchema = Type.Object(
  {
    lengthBytes: Type.Optional(
      Type.Integer({
        description:
          'The length in bytes of the amount of randomness to retrieve. Minimum 8 bytes, maximum 1024 bytes.',
      }),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        {
          description:
            'The ProtectionLevel to use when generating the random data. Currently, only HSM protection level is supported.',
        },
      ),
    ),
  },
  {
    ref: 'GenerateRandomBytesRequest',
    description: 'Request message for KeyManagementService.GenerateRandomBytes.',
  },
)

export type GenerateRandomBytesRequest = Static<typeof GenerateRandomBytesRequestSchema>

export const GenerateRandomBytesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.String({ description: 'The generated data.' })),
    dataCrc32c: Type.Optional(
      Type.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned GenerateRandomBytesResponse.data. An integrity check of GenerateRandomBytesResponse.data can be performed by computing the CRC32C checksum of GenerateRandomBytesResponse.data and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  {
    ref: 'GenerateRandomBytesResponse',
    description: 'Response message for KeyManagementService.GenerateRandomBytes.',
  },
)

export type GenerateRandomBytesResponse = Static<typeof GenerateRandomBytesResponseSchema>

export const ImportCryptoKeyVersionRequestSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED'),
          Type.Literal('GOOGLE_SYMMETRIC_ENCRYPTION'),
          Type.Literal('RSA_SIGN_PSS_2048_SHA256'),
          Type.Literal('RSA_SIGN_PSS_3072_SHA256'),
          Type.Literal('RSA_SIGN_PSS_4096_SHA256'),
          Type.Literal('RSA_SIGN_PSS_4096_SHA512'),
          Type.Literal('RSA_SIGN_PKCS1_2048_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_3072_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_4096_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_4096_SHA512'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_2048'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_3072'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_4096'),
          Type.Literal('RSA_DECRYPT_OAEP_2048_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_3072_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA512'),
          Type.Literal('RSA_DECRYPT_OAEP_2048_SHA1'),
          Type.Literal('RSA_DECRYPT_OAEP_3072_SHA1'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA1'),
          Type.Literal('EC_SIGN_P256_SHA256'),
          Type.Literal('EC_SIGN_P384_SHA384'),
          Type.Literal('EC_SIGN_SECP256K1_SHA256'),
          Type.Literal('HMAC_SHA256'),
          Type.Literal('HMAC_SHA1'),
          Type.Literal('HMAC_SHA384'),
          Type.Literal('HMAC_SHA512'),
          Type.Literal('HMAC_SHA224'),
          Type.Literal('EXTERNAL_SYMMETRIC_ENCRYPTION'),
        ],
        {
          description:
            'Required. The algorithm of the key being imported. This does not need to match the version_template of the CryptoKey this version imports into.',
        },
      ),
    ),
    cryptoKeyVersion: Type.Optional(
      Type.String({
        description:
          'Optional. The optional name of an existing CryptoKeyVersion to target for an import operation. If this field is not present, a new CryptoKeyVersion containing the supplied key material is created. If this field is present, the supplied key material is imported into the existing CryptoKeyVersion. To import into an existing CryptoKeyVersion, the CryptoKeyVersion must be a child of ImportCryptoKeyVersionRequest.parent, have been previously created via ImportCryptoKeyVersion, and be in DESTROYED or IMPORT_FAILED state. The key material and algorithm must match the previous CryptoKeyVersion exactly if the CryptoKeyVersion has ever contained key material.',
      }),
    ),
    importJob: Type.Optional(
      Type.String({
        description: 'Required. The name of the ImportJob that was used to wrap this key material.',
      }),
    ),
    rsaAesWrappedKey: Type.Optional(
      Type.String({
        description:
          'Optional. This field has the same meaning as wrapped_key. Prefer to use that field in new work. Either that field or this field (but not both) must be specified.',
      }),
    ),
    wrappedKey: Type.Optional(
      Type.String({
        description:
          'Optional. The wrapped key material to import. Before wrapping, key material must be formatted. If importing symmetric key material, the expected key material format is plain bytes. If importing asymmetric key material, the expected key material format is PKCS#8-encoded DER (the PrivateKeyInfo structure from RFC 5208). When wrapping with import methods (RSA_OAEP_3072_SHA1_AES_256 or RSA_OAEP_4096_SHA1_AES_256 or RSA_OAEP_3072_SHA256_AES_256 or RSA_OAEP_4096_SHA256_AES_256), this field must contain the concatenation of: 1. An ephemeral AES-256 wrapping key wrapped with the public_key using RSAES-OAEP with SHA-1/SHA-256, MGF1 with SHA-1/SHA-256, and an empty label. 2. The formatted key to be imported, wrapped with the ephemeral AES-256 key using AES-KWP (RFC 5649). This format is the same as the format produced by PKCS#11 mechanism CKM_RSA_AES_KEY_WRAP. When wrapping with import methods (RSA_OAEP_3072_SHA256 or RSA_OAEP_4096_SHA256), this field must contain the formatted key to be imported, wrapped with the public_key using RSAES-OAEP with SHA-256, MGF1 with SHA-256, and an empty label.',
      }),
    ),
  },
  {
    ref: 'ImportCryptoKeyVersionRequest',
    description: 'Request message for KeyManagementService.ImportCryptoKeyVersion.',
  },
)

export type ImportCryptoKeyVersionRequest = Static<typeof ImportCryptoKeyVersionRequestSchema>

export const WrappingPublicKeySchema = Type.Object(
  {
    pem: Type.Optional(
      Type.String({
        description:
          'The public key, encoded in PEM format. For more information, see the [RFC 7468](https://tools.ietf.org/html/rfc7468) sections for [General Considerations](https://tools.ietf.org/html/rfc7468#section-2) and [Textual Encoding of Subject Public Key Info] (https://tools.ietf.org/html/rfc7468#section-13).',
      }),
    ),
  },
  {
    ref: 'WrappingPublicKey',
    description:
      'The public key component of the wrapping key. For details of the type of key this public key corresponds to, see the ImportMethod.',
  },
)

export type WrappingPublicKey = Static<typeof WrappingPublicKeySchema>

export const ImportJobSchema = Type.Object(
  {
    attestation: Type.Optional(KeyOperationAttestationSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this ImportJob was created.',
        readOnly: true,
      }),
    ),
    expireEventTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time this ImportJob expired. Only present if state is EXPIRED.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which this ImportJob is scheduled for expiration and can no longer be used to import key material.',
        readOnly: true,
      }),
    ),
    generateTime: Type.Optional(
      Type.String({
        description: "Output only. The time this ImportJob's key material was generated.",
        readOnly: true,
      }),
    ),
    importMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPORT_METHOD_UNSPECIFIED'),
          Type.Literal('RSA_OAEP_3072_SHA1_AES_256'),
          Type.Literal('RSA_OAEP_4096_SHA1_AES_256'),
          Type.Literal('RSA_OAEP_3072_SHA256_AES_256'),
          Type.Literal('RSA_OAEP_4096_SHA256_AES_256'),
          Type.Literal('RSA_OAEP_3072_SHA256'),
          Type.Literal('RSA_OAEP_4096_SHA256'),
        ],
        {
          description:
            'Required. Immutable. The wrapping method to be used for incoming key material.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name for this ImportJob in the format `projects/*/locations/*/keyRings/*/importJobs/*`.',
        readOnly: true,
      }),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        {
          description:
            'Required. Immutable. The protection level of the ImportJob. This must match the protection_level of the version_template on the CryptoKey you attempt to import into.',
        },
      ),
    ),
    publicKey: Type.Optional(WrappingPublicKeySchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPORT_JOB_STATE_UNSPECIFIED'),
          Type.Literal('PENDING_GENERATION'),
          Type.Literal('ACTIVE'),
          Type.Literal('EXPIRED'),
        ],
        {
          description:
            'Output only. The current state of the ImportJob, indicating if it can be used.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'ImportJob',
    description:
      'An ImportJob can be used to create CryptoKeys and CryptoKeyVersions using pre-existing key material, generated outside of Cloud KMS. When an ImportJob is created, Cloud KMS will generate a "wrapping key", which is a public/private key pair. You use the wrapping key to encrypt (also known as wrap) the pre-existing key material to protect it during the import process. The nature of the wrapping key depends on the choice of import_method. When the wrapping key generation is complete, the state will be set to ACTIVE and the public_key can be fetched. The fetched public key can then be used to wrap your pre-existing key material. Once the key material is wrapped, it can be imported into a new CryptoKeyVersion in an existing CryptoKey by calling ImportCryptoKeyVersion. Multiple CryptoKeyVersions can be imported with a single ImportJob. Cloud KMS uses the private key portion of the wrapping key to unwrap the key material. Only Cloud KMS has access to the private key. An ImportJob expires 3 days after it is created. Once expired, Cloud KMS will no longer be able to import or unwrap any key material that was wrapped with the ImportJob\'s public key. For more information, see [Importing a key](https://cloud.google.com/kms/docs/importing-a-key).',
  },
)

export type ImportJob = Static<typeof ImportJobSchema>

export const KeyRingSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this KeyRing was created.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name for the KeyRing in the format `projects/*/locations/*/keyRings/*`.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'KeyRing', description: 'A KeyRing is a toplevel logical grouping of CryptoKeys.' },
)

export type KeyRing = Static<typeof KeyRingSchema>

export const ListCryptoKeyVersionsResponseSchema = Type.Object(
  {
    cryptoKeyVersions: Type.Optional(
      Type.Array(CryptoKeyVersionSchema, { description: 'The list of CryptoKeyVersions.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this value in ListCryptoKeyVersionsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The total number of CryptoKeyVersions that matched the query.',
      }),
    ),
  },
  {
    ref: 'ListCryptoKeyVersionsResponse',
    description: 'Response message for KeyManagementService.ListCryptoKeyVersions.',
  },
)

export type ListCryptoKeyVersionsResponse = Static<typeof ListCryptoKeyVersionsResponseSchema>

export const ListCryptoKeysResponseSchema = Type.Object(
  {
    cryptoKeys: Type.Optional(
      Type.Array(CryptoKeySchema, { description: 'The list of CryptoKeys.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this value in ListCryptoKeysRequest.page_token to retrieve the next page of results.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'The total number of CryptoKeys that matched the query.' }),
    ),
  },
  {
    ref: 'ListCryptoKeysResponse',
    description: 'Response message for KeyManagementService.ListCryptoKeys.',
  },
)

export type ListCryptoKeysResponse = Static<typeof ListCryptoKeysResponseSchema>

export const ListEkmConnectionsResponseSchema = Type.Object(
  {
    ekmConnections: Type.Optional(
      Type.Array(EkmConnectionSchema, { description: 'The list of EkmConnections.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this value in ListEkmConnectionsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'The total number of EkmConnections that matched the query.' }),
    ),
  },
  {
    ref: 'ListEkmConnectionsResponse',
    description: 'Response message for EkmService.ListEkmConnections.',
  },
)

export type ListEkmConnectionsResponse = Static<typeof ListEkmConnectionsResponseSchema>

export const ListImportJobsResponseSchema = Type.Object(
  {
    importJobs: Type.Optional(
      Type.Array(ImportJobSchema, { description: 'The list of ImportJobs.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this value in ListImportJobsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'The total number of ImportJobs that matched the query.' }),
    ),
  },
  {
    ref: 'ListImportJobsResponse',
    description: 'Response message for KeyManagementService.ListImportJobs.',
  },
)

export type ListImportJobsResponse = Static<typeof ListImportJobsResponseSchema>

export const ListKeyRingsResponseSchema = Type.Object(
  {
    keyRings: Type.Optional(Type.Array(KeyRingSchema, { description: 'The list of KeyRings.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this value in ListKeyRingsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'The total number of KeyRings that matched the query.' }),
    ),
  },
  {
    ref: 'ListKeyRingsResponse',
    description: 'Response message for KeyManagementService.ListKeyRings.',
  },
)

export type ListKeyRingsResponse = Static<typeof ListKeyRingsResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const LocationMetadataSchema = Type.Object(
  {
    ekmAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether CryptoKeys with protection_level EXTERNAL can be created in this location.',
      }),
    ),
    hsmAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether CryptoKeys with protection_level HSM can be created in this location.',
      }),
    ),
  },
  {
    ref: 'LocationMetadata',
    description: 'Cloud KMS metadata for the given google.cloud.location.Location.',
  },
)

export type LocationMetadata = Static<typeof LocationMetadataSchema>

export const MacSignRequestSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({
        description:
          'Required. The data to sign. The MAC tag is computed over this data field based on the specific algorithm.',
      }),
    ),
    dataCrc32c: Type.Optional(
      Type.String({
        description:
          'Optional. An optional CRC32C checksum of the MacSignRequest.data. If specified, KeyManagementService will verify the integrity of the received MacSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacSignRequest.data) is equal to MacSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { ref: 'MacSignRequest', description: 'Request message for KeyManagementService.MacSign.' },
)

export type MacSignRequest = Static<typeof MacSignRequestSchema>

export const MacSignResponseSchema = Type.Object(
  {
    mac: Type.Optional(Type.String({ description: 'The created signature.' })),
    macCrc32c: Type.Optional(
      Type.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned MacSignResponse.mac. An integrity check of MacSignResponse.mac can be performed by computing the CRC32C checksum of MacSignResponse.mac and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the CryptoKeyVersion used for signing. Check this field to verify that the intended resource was used for signing.',
      }),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        { description: 'The ProtectionLevel of the CryptoKeyVersion used for signing.' },
      ),
    ),
    verifiedDataCrc32c: Type.Optional(
      Type.Boolean({
        description:
          "Integrity verification field. A flag indicating whether MacSignRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacSignRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacSignRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
  },
  { ref: 'MacSignResponse', description: 'Response message for KeyManagementService.MacSign.' },
)

export type MacSignResponse = Static<typeof MacSignResponseSchema>

export const MacVerifyRequestSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({
        description:
          'Required. The data used previously as a MacSignRequest.data to generate the MAC tag.',
      }),
    ),
    dataCrc32c: Type.Optional(
      Type.String({
        description:
          'Optional. An optional CRC32C checksum of the MacVerifyRequest.data. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.data) is equal to MacVerifyRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
    mac: Type.Optional(Type.String({ description: 'Required. The signature to verify.' })),
    macCrc32c: Type.Optional(
      Type.String({
        description:
          'Optional. An optional CRC32C checksum of the MacVerifyRequest.mac. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.mac using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.tag) is equal to MacVerifyRequest.mac_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
      }),
    ),
  },
  { ref: 'MacVerifyRequest', description: 'Request message for KeyManagementService.MacVerify.' },
)

export type MacVerifyRequest = Static<typeof MacVerifyRequestSchema>

export const MacVerifyResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the CryptoKeyVersion used for verification. Check this field to verify that the intended resource was used for verification.',
      }),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        { description: 'The ProtectionLevel of the CryptoKeyVersion used for verification.' },
      ),
    ),
    success: Type.Optional(
      Type.Boolean({
        description:
          'This field indicates whether or not the verification operation for MacVerifyRequest.mac over MacVerifyRequest.data was successful.',
      }),
    ),
    verifiedDataCrc32c: Type.Optional(
      Type.Boolean({
        description:
          "Integrity verification field. A flag indicating whether MacVerifyRequest.data_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacVerifyRequest.data_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacVerifyRequest.data_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
    verifiedMacCrc32c: Type.Optional(
      Type.Boolean({
        description:
          "Integrity verification field. A flag indicating whether MacVerifyRequest.mac_crc32c was received by KeyManagementService and used for the integrity verification of the data. A false value of this field indicates either that MacVerifyRequest.mac_crc32c was left unset or that it was not delivered to KeyManagementService. If you've set MacVerifyRequest.mac_crc32c but this field is still false, discard the response and perform a limited number of retries.",
      }),
    ),
    verifiedSuccessIntegrity: Type.Optional(
      Type.Boolean({
        description:
          'Integrity verification field. This value is used for the integrity verification of [MacVerifyResponse.success]. If the value of this field contradicts the value of [MacVerifyResponse.success], discard the response and perform a limited number of retries.',
      }),
    ),
  },
  { ref: 'MacVerifyResponse', description: 'Response message for KeyManagementService.MacVerify.' },
)

export type MacVerifyResponse = Static<typeof MacVerifyResponseSchema>

export const PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const PublicKeySchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED'),
          Type.Literal('GOOGLE_SYMMETRIC_ENCRYPTION'),
          Type.Literal('RSA_SIGN_PSS_2048_SHA256'),
          Type.Literal('RSA_SIGN_PSS_3072_SHA256'),
          Type.Literal('RSA_SIGN_PSS_4096_SHA256'),
          Type.Literal('RSA_SIGN_PSS_4096_SHA512'),
          Type.Literal('RSA_SIGN_PKCS1_2048_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_3072_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_4096_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_4096_SHA512'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_2048'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_3072'),
          Type.Literal('RSA_SIGN_RAW_PKCS1_4096'),
          Type.Literal('RSA_DECRYPT_OAEP_2048_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_3072_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA256'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA512'),
          Type.Literal('RSA_DECRYPT_OAEP_2048_SHA1'),
          Type.Literal('RSA_DECRYPT_OAEP_3072_SHA1'),
          Type.Literal('RSA_DECRYPT_OAEP_4096_SHA1'),
          Type.Literal('EC_SIGN_P256_SHA256'),
          Type.Literal('EC_SIGN_P384_SHA384'),
          Type.Literal('EC_SIGN_SECP256K1_SHA256'),
          Type.Literal('HMAC_SHA256'),
          Type.Literal('HMAC_SHA1'),
          Type.Literal('HMAC_SHA384'),
          Type.Literal('HMAC_SHA512'),
          Type.Literal('HMAC_SHA224'),
          Type.Literal('EXTERNAL_SYMMETRIC_ENCRYPTION'),
        ],
        { description: 'The Algorithm associated with this key.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the CryptoKeyVersion public key. Provided here for verification. NOTE: This field is in Beta.',
      }),
    ),
    pem: Type.Optional(
      Type.String({
        description:
          'The public key, encoded in PEM format. For more information, see the [RFC 7468](https://tools.ietf.org/html/rfc7468) sections for [General Considerations](https://tools.ietf.org/html/rfc7468#section-2) and [Textual Encoding of Subject Public Key Info] (https://tools.ietf.org/html/rfc7468#section-13).',
      }),
    ),
    pemCrc32c: Type.Optional(
      Type.String({
        description:
          'Integrity verification field. A CRC32C checksum of the returned PublicKey.pem. An integrity check of PublicKey.pem can be performed by computing the CRC32C checksum of PublicKey.pem and comparing your results to this field. Discard the response in case of non-matching checksum values, and perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type. NOTE: This field is in Beta.',
      }),
    ),
    protectionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTECTION_LEVEL_UNSPECIFIED'),
          Type.Literal('SOFTWARE'),
          Type.Literal('HSM'),
          Type.Literal('EXTERNAL'),
          Type.Literal('EXTERNAL_VPC'),
        ],
        { description: 'The ProtectionLevel of the CryptoKeyVersion public key.' },
      ),
    ),
  },
  {
    ref: 'PublicKey',
    description: 'The public key for a given CryptoKeyVersion. Obtained via GetPublicKey.',
  },
)

export type PublicKey = Static<typeof PublicKeySchema>

export const RestoreCryptoKeyVersionRequestSchema = Type.Object(
  {},
  {
    ref: 'RestoreCryptoKeyVersionRequest',
    description: 'Request message for KeyManagementService.RestoreCryptoKeyVersion.',
  },
)

export type RestoreCryptoKeyVersionRequest = Static<typeof RestoreCryptoKeyVersionRequestSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const UpdateCryptoKeyPrimaryVersionRequestSchema = Type.Object(
  {
    cryptoKeyVersionId: Type.Optional(
      Type.String({
        description: 'Required. The id of the child CryptoKeyVersion to use as primary.',
      }),
    ),
  },
  {
    ref: 'UpdateCryptoKeyPrimaryVersionRequest',
    description: 'Request message for KeyManagementService.UpdateCryptoKeyPrimaryVersion.',
  },
)

export type UpdateCryptoKeyPrimaryVersionRequest = Static<
  typeof UpdateCryptoKeyPrimaryVersionRequestSchema
>

export const VerifyConnectivityResponseSchema = Type.Object(
  {},
  {
    ref: 'VerifyConnectivityResponse',
    description: 'Response message for EkmService.VerifyConnectivity.',
  },
)

export type VerifyConnectivityResponse = Static<typeof VerifyConnectivityResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
