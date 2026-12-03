import { t } from 'elysia'

export const GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema = t.Object(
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

export const GoogleCloudKmsV1KeyOperationAttestationSchema = t.Object(
  {
    certChains: t.ReadonlyOptional(GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema),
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

export const GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema = t.Object(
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

export const GoogleCloudKmsV1CryptoKeyVersionSchema = t.Object(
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
    attestation: t.ReadonlyOptional(GoogleCloudKmsV1KeyOperationAttestationSchema),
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
    externalProtectionLevelOptions: t.Optional(
      GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema,
    ),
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

export const GoogleCloudKmsV1CryptoKeyVersionTemplateSchema = t.Object(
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

export const GoogleCloudKmsV1CryptoKeySchema = t.Object(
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
    primary: t.ReadonlyOptional(GoogleCloudKmsV1CryptoKeyVersionSchema),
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
    versionTemplate: t.Optional(GoogleCloudKmsV1CryptoKeyVersionTemplateSchema),
  },
  {
    description:
      'A CryptoKey represents a logical key that can be used for cryptographic operations. A CryptoKey is made up of zero or more versions, which represent the actual key material used in cryptographic operations.',
  },
)

export const GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema = t.Object(
  {
    cryptoKeys: t.Optional(
      t.Array(GoogleCloudKmsV1CryptoKeySchema, { description: 'The list of CryptoKeys.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The page token returned from the previous response if the next page is desired.',
      }),
    ),
  },
  { description: 'Response message for KeyDashboardService.ListCryptoKeys.' },
)

export const GoogleCloudKmsInventoryV1ProtectedResourceSchema = t.Object(
  {
    cloudProduct: t.Optional(
      t.String({ description: 'The Cloud product that owns the resource. Example: `compute`' }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which this resource was created. The granularity is in seconds. Timestamp.nanos will always be 0.',
        readOnly: true,
      }),
    ),
    cryptoKeyVersion: t.Optional(
      t.String({
        description:
          'The name of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key version data to Asset Inventory. If there are multiple key versions protecting the resource, then this is same value as the first element of crypto_key_versions.',
      }),
    ),
    cryptoKeyVersions: t.Optional(
      t.Array(t.String(), {
        description:
          'The names of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key versions data to Asset Inventory. The first element of this field is stored in crypto_key_version.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: "A key-value pair of the resource's labels (v1) to their values.",
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Location can be `global`, regional like `us-east1`, or zonal like `us-west1-b`.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The full resource name of the resource. Example: `//compute.googleapis.com/projects/my_project_123/zones/zone1/instances/instance1`.',
      }),
    ),
    project: t.Optional(t.String({ description: 'Format: `projects/{PROJECT_NUMBER}`.' })),
    projectId: t.Optional(
      t.String({ description: 'The ID of the project that owns the resource.' }),
    ),
    resourceType: t.Optional(t.String({ description: 'Example: `compute.googleapis.com/Disk`' })),
  },
  { description: 'Metadata about a resource protected by a Cloud KMS key.' },
)

export const GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema = t.Object(
  {
    cloudProducts: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The number of resources protected by the key grouped by Cloud product.',
      }),
    ),
    locations: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The number of resources protected by the key grouped by region.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The full name of the ProtectedResourcesSummary resource. Example: projects/test-project/locations/us/keyRings/test-keyring/cryptoKeys/test-key/protectedResourcesSummary',
      }),
    ),
    projectCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of distinct Cloud projects in the same Cloud organization as the key that have resources protected by the key.',
      }),
    ),
    resourceCount: t.Optional(
      t.String({
        description:
          'The total number of protected resources in the same Cloud organization as the key.',
      }),
    ),
    resourceTypes: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The number of resources protected by the key grouped by resource type.',
      }),
    ),
  },
  {
    description:
      'Aggregate information about the resources protected by a Cloud KMS key in the same Cloud organization as the key.',
  },
)

export const GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    protectedResources: t.Optional(
      t.Array(GoogleCloudKmsInventoryV1ProtectedResourceSchema, {
        description: 'Protected resources for this page.',
      }),
    ),
  },
  { description: 'Response message for KeyTrackingService.SearchProtectedResources.' },
)
