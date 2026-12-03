import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema = type({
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

export type GoogleCloudKmsV1KeyOperationAttestationCertificateChains =
  typeof GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema.infer

export const GoogleCloudKmsV1KeyOperationAttestationSchema = type({
  'certChains?': GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema.describe(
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

export type GoogleCloudKmsV1KeyOperationAttestation =
  typeof GoogleCloudKmsV1KeyOperationAttestationSchema.infer

export const GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema = type({
  'ekmConnectionKeyPath?': type('string').describe(
    'The path to the external key material on the EKM when using EkmConnection e.g., "v0/my/key". Set this field instead of external_key_uri when using an EkmConnection.',
  ),
  'externalKeyUri?': type('string').describe(
    'The URI for an external resource that this CryptoKeyVersion represents.',
  ),
}).describe(
  'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
)

export type GoogleCloudKmsV1ExternalProtectionLevelOptions =
  typeof GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema.infer

export const GoogleCloudKmsV1CryptoKeyVersionSchema = type({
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
  'attestation?': GoogleCloudKmsV1KeyOperationAttestationSchema.describe(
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
  'externalProtectionLevelOptions?': GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema.describe(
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

export type GoogleCloudKmsV1CryptoKeyVersion = typeof GoogleCloudKmsV1CryptoKeyVersionSchema.infer

export const GoogleCloudKmsV1CryptoKeyVersionTemplateSchema = type({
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

export type GoogleCloudKmsV1CryptoKeyVersionTemplate =
  typeof GoogleCloudKmsV1CryptoKeyVersionTemplateSchema.infer

export const GoogleCloudKmsV1CryptoKeySchema = type({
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
  'primary?': GoogleCloudKmsV1CryptoKeyVersionSchema.describe(
    'Output only. A copy of the "primary" CryptoKeyVersion that will be used by Encrypt when this CryptoKey is given in EncryptRequest.name. The CryptoKey\'s primary version can be updated via UpdateCryptoKeyPrimaryVersion. Keys with purpose ENCRYPT_DECRYPT may have a primary. For other keys, this field will be omitted.',
  ),
  'purpose?': type(
    "'CRYPTO_KEY_PURPOSE_UNSPECIFIED' | 'ENCRYPT_DECRYPT' | 'ASYMMETRIC_SIGN' | 'ASYMMETRIC_DECRYPT' | 'MAC'",
  ).describe('Immutable. The immutable purpose of this CryptoKey.'),
  'rotationPeriod?': type('string').describe(
    'next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
  ),
  'versionTemplate?': GoogleCloudKmsV1CryptoKeyVersionTemplateSchema.describe(
    'A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template.',
  ),
}).describe(
  'A CryptoKey represents a logical key that can be used for cryptographic operations. A CryptoKey is made up of zero or more versions, which represent the actual key material used in cryptographic operations.',
)

export type GoogleCloudKmsV1CryptoKey = typeof GoogleCloudKmsV1CryptoKeySchema.infer

export const GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema = type({
  'cryptoKeys?': type(GoogleCloudKmsV1CryptoKeySchema).array().describe('The list of CryptoKeys.'),
  'nextPageToken?': type('string').describe(
    'The page token returned from the previous response if the next page is desired.',
  ),
}).describe('Response message for KeyDashboardService.ListCryptoKeys.')

export type GoogleCloudKmsInventoryV1ListCryptoKeysResponse =
  typeof GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema.infer

export const GoogleCloudKmsInventoryV1ProtectedResourceSchema = type({
  'cloudProduct?': type('string').describe(
    'The Cloud product that owns the resource. Example: `compute`',
  ),
  'createTime?': type('string').describe(
    'Output only. The time at which this resource was created. The granularity is in seconds. Timestamp.nanos will always be 0.',
  ),
  'cryptoKeyVersion?': type('string').describe(
    'The name of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key version data to Asset Inventory. If there are multiple key versions protecting the resource, then this is same value as the first element of crypto_key_versions.',
  ),
  'cryptoKeyVersions?': type('string[]').describe(
    'The names of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key versions data to Asset Inventory. The first element of this field is stored in crypto_key_version.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    "A key-value pair of the resource's labels (v1) to their values.",
  ),
  'location?': type('string').describe(
    'Location can be `global`, regional like `us-east1`, or zonal like `us-west1-b`.',
  ),
  'name?': type('string').describe(
    'The full resource name of the resource. Example: `//compute.googleapis.com/projects/my_project_123/zones/zone1/instances/instance1`.',
  ),
  'project?': type('string').describe('Format: `projects/{PROJECT_NUMBER}`.'),
  'projectId?': type('string').describe('The ID of the project that owns the resource.'),
  'resourceType?': type('string').describe('Example: `compute.googleapis.com/Disk`'),
}).describe('Metadata about a resource protected by a Cloud KMS key.')

export type GoogleCloudKmsInventoryV1ProtectedResource =
  typeof GoogleCloudKmsInventoryV1ProtectedResourceSchema.infer

export const GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema = type({
  'cloudProducts?': type({ '[string]': 'string' }).describe(
    'The number of resources protected by the key grouped by Cloud product.',
  ),
  'locations?': type({ '[string]': 'string' }).describe(
    'The number of resources protected by the key grouped by region.',
  ),
  'name?': type('string').describe(
    'The full name of the ProtectedResourcesSummary resource. Example: projects/test-project/locations/us/keyRings/test-keyring/cryptoKeys/test-key/protectedResourcesSummary',
  ),
  'projectCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of distinct Cloud projects in the same Cloud organization as the key that have resources protected by the key.',
  ),
  'resourceCount?': type('string').describe(
    'The total number of protected resources in the same Cloud organization as the key.',
  ),
  'resourceTypes?': type({ '[string]': 'string' }).describe(
    'The number of resources protected by the key grouped by resource type.',
  ),
}).describe(
  'Aggregate information about the resources protected by a Cloud KMS key in the same Cloud organization as the key.',
)

export type GoogleCloudKmsInventoryV1ProtectedResourcesSummary =
  typeof GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema.infer

export const GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'protectedResources?': type(GoogleCloudKmsInventoryV1ProtectedResourceSchema)
    .array()
    .describe('Protected resources for this page.'),
}).describe('Response message for KeyTrackingService.SearchProtectedResources.')

export type GoogleCloudKmsInventoryV1SearchProtectedResourcesResponse =
  typeof GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema.infer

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
  response: { '~standard': GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema['~standard'] },
})

export const getV1ScopeProtectedResourcesSearchHandler = defineHandler({
  param: { '~standard': type({ scope: 'string' })['~standard'] },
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
      'cryptoKey?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema['~standard'],
  },
})
