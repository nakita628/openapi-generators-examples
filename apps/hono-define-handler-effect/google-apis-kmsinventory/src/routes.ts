import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema = Schema.Struct({
  caviumCerts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Cavium certificate chain corresponding to the attestation.',
    }),
  ),
  googleCardCerts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Google card certificate chain corresponding to the attestation.',
    }),
  ),
  googlePartitionCerts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Google partition certificate chain corresponding to the attestation.',
    }),
  ),
}).annotate({
  description:
    'Certificate chains needed to verify the attestation. Certificates in chains are PEM-encoded and are ordered based on https://tools.ietf.org/html/rfc5246#section-7.4.2.',
})

export type GoogleCloudKmsV1KeyOperationAttestationCertificateChains = Schema.Schema.Type<
  typeof GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema
>

export const GoogleCloudKmsV1KeyOperationAttestationSchema = Schema.Struct({
  certChains: Schema.optionalKey(
    GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema.annotate({
      description: 'Output only. The certificate chains needed to validate the attestation',
      readOnly: true,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The attestation data provided by the HSM when the key operation was performed.',
      readOnly: true,
    }),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'ATTESTATION_FORMAT_UNSPECIFIED',
      'CAVIUM_V1_COMPRESSED',
      'CAVIUM_V2_COMPRESSED',
    ]).annotate({
      description: 'Output only. The format of the attestation data.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Contains an HSM-generated attestation about a key operation. For more information, see [Verifying attestations] (https://cloud.google.com/kms/docs/attest-key).',
})

export type GoogleCloudKmsV1KeyOperationAttestation = Schema.Schema.Type<
  typeof GoogleCloudKmsV1KeyOperationAttestationSchema
>

export const GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema = Schema.Struct({
  ekmConnectionKeyPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path to the external key material on the EKM when using EkmConnection e.g., "v0/my/key". Set this field instead of external_key_uri when using an EkmConnection.',
    }),
  ),
  externalKeyUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI for an external resource that this CryptoKeyVersion represents.',
    }),
  ),
}).annotate({
  description:
    'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
})

export type GoogleCloudKmsV1ExternalProtectionLevelOptions = Schema.Schema.Type<
  typeof GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema
>

export const GoogleCloudKmsV1CryptoKeyVersionSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
      readOnly: true,
    }),
  ),
  attestation: Schema.optionalKey(
    GoogleCloudKmsV1KeyOperationAttestationSchema.annotate({
      description:
        'Output only. Statement that was generated and signed by the HSM at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only provided for key versions with protection_level HSM.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which this CryptoKeyVersion was created.',
      readOnly: true,
    }),
  ),
  destroyEventTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
      readOnly: true,
    }),
  ),
  destroyTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
      readOnly: true,
    }),
  ),
  externalDestructionFailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
      readOnly: true,
    }),
  ),
  externalProtectionLevelOptions: Schema.optionalKey(
    GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema.annotate({
      description:
        'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
    }),
  ),
  generateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The time this CryptoKeyVersion's key material was generated.",
      readOnly: true,
    }),
  ),
  generationFailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
      readOnly: true,
    }),
  ),
  importFailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
      readOnly: true,
    }),
  ),
  importJob: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
      readOnly: true,
    }),
  ),
  importTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name for this CryptoKeyVersion in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.',
      readOnly: true,
    }),
  ),
  protectionLevel: Schema.optionalKey(
    Schema.Literals([
      'PROTECTION_LEVEL_UNSPECIFIED',
      'SOFTWARE',
      'HSM',
      'EXTERNAL',
      'EXTERNAL_VPC',
    ]).annotate({
      description:
        'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
      readOnly: true,
    }),
  ),
  reimportEligible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The current state of the CryptoKeyVersion.' }),
  ),
}).annotate({
  description:
    'A CryptoKeyVersion represents an individual cryptographic key, and the associated key material. An ENABLED version can be used for cryptographic operations. For security reasons, the raw cryptographic key material represented by a CryptoKeyVersion can never be viewed or exported. It can only be used to encrypt, decrypt, or sign data when an authorized user or application invokes Cloud KMS.',
})

export type GoogleCloudKmsV1CryptoKeyVersion = Schema.Schema.Type<
  typeof GoogleCloudKmsV1CryptoKeyVersionSchema
>

export const GoogleCloudKmsV1CryptoKeyVersionTemplateSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Required. Algorithm to use when creating a CryptoKeyVersion based on this template. For backwards compatibility, GOOGLE_SYMMETRIC_ENCRYPTION is implied if both this field is omitted and CryptoKey.purpose is ENCRYPT_DECRYPT.',
    }),
  ),
  protectionLevel: Schema.optionalKey(
    Schema.Literals([
      'PROTECTION_LEVEL_UNSPECIFIED',
      'SOFTWARE',
      'HSM',
      'EXTERNAL',
      'EXTERNAL_VPC',
    ]).annotate({
      description:
        'ProtectionLevel to use when creating a CryptoKeyVersion based on this template. Immutable. Defaults to SOFTWARE.',
    }),
  ),
}).annotate({
  description:
    'A CryptoKeyVersionTemplate specifies the properties to use when creating a new CryptoKeyVersion, either manually with CreateCryptoKeyVersion or automatically as a result of auto-rotation.',
})

export type GoogleCloudKmsV1CryptoKeyVersionTemplate = Schema.Schema.Type<
  typeof GoogleCloudKmsV1CryptoKeyVersionTemplateSchema
>

export const GoogleCloudKmsV1CryptoKeySchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which this CryptoKey was created.',
      readOnly: true,
    }),
  ),
  cryptoKeyBackend: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.',
    }),
  ),
  destroyScheduledDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 24 hours.',
    }),
  ),
  importOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Immutable. Whether this key may contain imported versions only.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.',
      readOnly: true,
    }),
  ),
  nextRotationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
    }),
  ),
  primary: Schema.optionalKey(
    GoogleCloudKmsV1CryptoKeyVersionSchema.annotate({
      description:
        'Output only. A copy of the "primary" CryptoKeyVersion that will be used by Encrypt when this CryptoKey is given in EncryptRequest.name. The CryptoKey\'s primary version can be updated via UpdateCryptoKeyPrimaryVersion. Keys with purpose ENCRYPT_DECRYPT may have a primary. For other keys, this field will be omitted.',
      readOnly: true,
    }),
  ),
  purpose: Schema.optionalKey(
    Schema.Literals([
      'CRYPTO_KEY_PURPOSE_UNSPECIFIED',
      'ENCRYPT_DECRYPT',
      'ASYMMETRIC_SIGN',
      'ASYMMETRIC_DECRYPT',
      'MAC',
    ]).annotate({ description: 'Immutable. The immutable purpose of this CryptoKey.' }),
  ),
  rotationPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
    }),
  ),
  versionTemplate: Schema.optionalKey(
    GoogleCloudKmsV1CryptoKeyVersionTemplateSchema.annotate({
      description:
        'A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template.',
    }),
  ),
}).annotate({
  description:
    'A CryptoKey represents a logical key that can be used for cryptographic operations. A CryptoKey is made up of zero or more versions, which represent the actual key material used in cryptographic operations.',
})

export type GoogleCloudKmsV1CryptoKey = Schema.Schema.Type<typeof GoogleCloudKmsV1CryptoKeySchema>

export const GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema = Schema.Struct({
  cryptoKeys: Schema.optionalKey(
    Schema.Array(GoogleCloudKmsV1CryptoKeySchema).annotate({
      description: 'The list of CryptoKeys.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page token returned from the previous response if the next page is desired.',
    }),
  ),
}).annotate({ description: 'Response message for KeyDashboardService.ListCryptoKeys.' })

export type GoogleCloudKmsInventoryV1ListCryptoKeysResponse = Schema.Schema.Type<
  typeof GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema
>

export const GoogleCloudKmsInventoryV1ProtectedResourceSchema = Schema.Struct({
  cloudProduct: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Cloud product that owns the resource. Example: `compute`',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which this resource was created. The granularity is in seconds. Timestamp.nanos will always be 0.',
      readOnly: true,
    }),
  ),
  cryptoKeyVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key version data to Asset Inventory. If there are multiple key versions protecting the resource, then this is same value as the first element of crypto_key_versions.',
    }),
  ),
  cryptoKeyVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The names of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key versions data to Asset Inventory. The first element of this field is stored in crypto_key_version.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: "A key-value pair of the resource's labels (v1) to their values.",
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location can be `global`, regional like `us-east1`, or zonal like `us-west1-b`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full resource name of the resource. Example: `//compute.googleapis.com/projects/my_project_123/zones/zone1/instances/instance1`.',
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({ description: 'Format: `projects/{PROJECT_NUMBER}`.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the project that owns the resource.' }),
  ),
  resourceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Example: `compute.googleapis.com/Disk`' }),
  ),
}).annotate({ description: 'Metadata about a resource protected by a Cloud KMS key.' })

export type GoogleCloudKmsInventoryV1ProtectedResource = Schema.Schema.Type<
  typeof GoogleCloudKmsInventoryV1ProtectedResourceSchema
>

export const GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema = Schema.Struct({
  cloudProducts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The number of resources protected by the key grouped by Cloud product.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The number of resources protected by the key grouped by region.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full name of the ProtectedResourcesSummary resource. Example: projects/test-project/locations/us/keyRings/test-keyring/cryptoKeys/test-key/protectedResourcesSummary',
    }),
  ),
  projectCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of distinct Cloud projects in the same Cloud organization as the key that have resources protected by the key.',
    }),
  ),
  resourceCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of protected resources in the same Cloud organization as the key.',
    }),
  ),
  resourceTypes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The number of resources protected by the key grouped by resource type.',
    }),
  ),
}).annotate({
  description:
    'Aggregate information about the resources protected by a Cloud KMS key in the same Cloud organization as the key.',
})

export type GoogleCloudKmsInventoryV1ProtectedResourcesSummary = Schema.Schema.Type<
  typeof GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema
>

export const GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  protectedResources: Schema.optionalKey(
    Schema.Array(GoogleCloudKmsInventoryV1ProtectedResourceSchema).annotate({
      description: 'Protected resources for this page.',
    }),
  ),
}).annotate({ description: 'Response message for KeyTrackingService.SearchProtectedResources.' })

export type GoogleCloudKmsInventoryV1SearchProtectedResourcesResponse = Schema.Schema.Type<
  typeof GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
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
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NameProtectedResourcesSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema),
})

export const getV1ParentCryptoKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema),
})

export const getV1ScopeProtectedResourcesSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      cryptoKey: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema,
  ),
})
