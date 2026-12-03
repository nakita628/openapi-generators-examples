import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema = v.pipe(
  v.partial(
    v.object({
      caviumCerts: v.pipe(
        v.array(v.string()),
        v.description('Cavium certificate chain corresponding to the attestation.'),
      ),
      googleCardCerts: v.pipe(
        v.array(v.string()),
        v.description('Google card certificate chain corresponding to the attestation.'),
      ),
      googlePartitionCerts: v.pipe(
        v.array(v.string()),
        v.description('Google partition certificate chain corresponding to the attestation.'),
      ),
    }),
  ),
  v.description(
    'Certificate chains needed to verify the attestation. Certificates in chains are PEM-encoded and are ordered based on https://tools.ietf.org/html/rfc5246#section-7.4.2.',
  ),
)

export type GoogleCloudKmsV1KeyOperationAttestationCertificateChains = v.InferOutput<
  typeof GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema
>

export const GoogleCloudKmsV1KeyOperationAttestationSchema = v.pipe(
  v.partial(
    v.object({
      certChains: v.pipe(
        GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema,
        v.description('Output only. The certificate chains needed to validate the attestation'),
        v.metadata({ readOnly: true }),
      ),
      content: v.pipe(
        v.string(),
        v.description(
          'Output only. The attestation data provided by the HSM when the key operation was performed.',
        ),
        v.metadata({ readOnly: true }),
      ),
      format: v.pipe(
        v.picklist([
          'ATTESTATION_FORMAT_UNSPECIFIED',
          'CAVIUM_V1_COMPRESSED',
          'CAVIUM_V2_COMPRESSED',
        ]),
        v.description('Output only. The format of the attestation data.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Contains an HSM-generated attestation about a key operation. For more information, see [Verifying attestations] (https://cloud.google.com/kms/docs/attest-key).',
  ),
)

export type GoogleCloudKmsV1KeyOperationAttestation = v.InferOutput<
  typeof GoogleCloudKmsV1KeyOperationAttestationSchema
>

export const GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      ekmConnectionKeyPath: v.pipe(
        v.string(),
        v.description(
          'The path to the external key material on the EKM when using EkmConnection e.g., "v0/my/key". Set this field instead of external_key_uri when using an EkmConnection.',
        ),
      ),
      externalKeyUri: v.pipe(
        v.string(),
        v.description('The URI for an external resource that this CryptoKeyVersion represents.'),
      ),
    }),
  ),
  v.description(
    'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
  ),
)

export type GoogleCloudKmsV1ExternalProtectionLevelOptions = v.InferOutput<
  typeof GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema
>

export const GoogleCloudKmsV1CryptoKeyVersionSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
        ),
        v.metadata({ readOnly: true }),
      ),
      attestation: v.pipe(
        GoogleCloudKmsV1KeyOperationAttestationSchema,
        v.description(
          'Output only. Statement that was generated and signed by the HSM at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only provided for key versions with protection_level HSM.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which this CryptoKeyVersion was created.'),
        v.metadata({ readOnly: true }),
      ),
      destroyEventTime: v.pipe(
        v.string(),
        v.description(
          "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
        ),
        v.metadata({ readOnly: true }),
      ),
      destroyTime: v.pipe(
        v.string(),
        v.description(
          "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
        ),
        v.metadata({ readOnly: true }),
      ),
      externalDestructionFailureReason: v.pipe(
        v.string(),
        v.description(
          'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
        ),
        v.metadata({ readOnly: true }),
      ),
      externalProtectionLevelOptions: v.pipe(
        GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema,
        v.description(
          'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
        ),
      ),
      generateTime: v.pipe(
        v.string(),
        v.description("Output only. The time this CryptoKeyVersion's key material was generated."),
        v.metadata({ readOnly: true }),
      ),
      generationFailureReason: v.pipe(
        v.string(),
        v.description(
          'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
        ),
        v.metadata({ readOnly: true }),
      ),
      importFailureReason: v.pipe(
        v.string(),
        v.description(
          'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
        ),
        v.metadata({ readOnly: true }),
      ),
      importJob: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
        ),
        v.metadata({ readOnly: true }),
      ),
      importTime: v.pipe(
        v.string(),
        v.description(
          "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name for this CryptoKeyVersion in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      protectionLevel: v.pipe(
        v.picklist(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC']),
        v.description(
          'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
        ),
        v.metadata({ readOnly: true }),
      ),
      reimportEligible: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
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
        ]),
        v.description('The current state of the CryptoKeyVersion.'),
      ),
    }),
  ),
  v.description(
    'A CryptoKeyVersion represents an individual cryptographic key, and the associated key material. An ENABLED version can be used for cryptographic operations. For security reasons, the raw cryptographic key material represented by a CryptoKeyVersion can never be viewed or exported. It can only be used to encrypt, decrypt, or sign data when an authorized user or application invokes Cloud KMS.',
  ),
)

export type GoogleCloudKmsV1CryptoKeyVersion = v.InferOutput<
  typeof GoogleCloudKmsV1CryptoKeyVersionSchema
>

export const GoogleCloudKmsV1CryptoKeyVersionTemplateSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Required. Algorithm to use when creating a CryptoKeyVersion based on this template. For backwards compatibility, GOOGLE_SYMMETRIC_ENCRYPTION is implied if both this field is omitted and CryptoKey.purpose is ENCRYPT_DECRYPT.',
        ),
      ),
      protectionLevel: v.pipe(
        v.picklist(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC']),
        v.description(
          'ProtectionLevel to use when creating a CryptoKeyVersion based on this template. Immutable. Defaults to SOFTWARE.',
        ),
      ),
    }),
  ),
  v.description(
    'A CryptoKeyVersionTemplate specifies the properties to use when creating a new CryptoKeyVersion, either manually with CreateCryptoKeyVersion or automatically as a result of auto-rotation.',
  ),
)

export type GoogleCloudKmsV1CryptoKeyVersionTemplate = v.InferOutput<
  typeof GoogleCloudKmsV1CryptoKeyVersionTemplateSchema
>

export const GoogleCloudKmsV1CryptoKeySchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which this CryptoKey was created.'),
        v.metadata({ readOnly: true }),
      ),
      cryptoKeyBackend: v.pipe(
        v.string(),
        v.description(
          'Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.',
        ),
      ),
      destroyScheduledDuration: v.pipe(
        v.string(),
        v.description(
          'Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 24 hours.',
        ),
      ),
      importOnly: v.pipe(
        v.boolean(),
        v.description('Immutable. Whether this key may contain imported versions only.'),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      nextRotationTime: v.pipe(
        v.string(),
        v.description(
          'At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
        ),
      ),
      primary: v.pipe(
        GoogleCloudKmsV1CryptoKeyVersionSchema,
        v.description(
          'Output only. A copy of the "primary" CryptoKeyVersion that will be used by Encrypt when this CryptoKey is given in EncryptRequest.name. The CryptoKey\'s primary version can be updated via UpdateCryptoKeyPrimaryVersion. Keys with purpose ENCRYPT_DECRYPT may have a primary. For other keys, this field will be omitted.',
        ),
        v.metadata({ readOnly: true }),
      ),
      purpose: v.pipe(
        v.picklist([
          'CRYPTO_KEY_PURPOSE_UNSPECIFIED',
          'ENCRYPT_DECRYPT',
          'ASYMMETRIC_SIGN',
          'ASYMMETRIC_DECRYPT',
          'MAC',
        ]),
        v.description('Immutable. The immutable purpose of this CryptoKey.'),
      ),
      rotationPeriod: v.pipe(
        v.string(),
        v.description(
          'next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
        ),
      ),
      versionTemplate: v.pipe(
        GoogleCloudKmsV1CryptoKeyVersionTemplateSchema,
        v.description(
          'A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template.',
        ),
      ),
    }),
  ),
  v.description(
    'A CryptoKey represents a logical key that can be used for cryptographic operations. A CryptoKey is made up of zero or more versions, which represent the actual key material used in cryptographic operations.',
  ),
)

export type GoogleCloudKmsV1CryptoKey = v.InferOutput<typeof GoogleCloudKmsV1CryptoKeySchema>

export const GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      cryptoKeys: v.pipe(
        v.array(GoogleCloudKmsV1CryptoKeySchema),
        v.description('The list of CryptoKeys.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The page token returned from the previous response if the next page is desired.',
        ),
      ),
    }),
  ),
  v.description('Response message for KeyDashboardService.ListCryptoKeys.'),
)

export type GoogleCloudKmsInventoryV1ListCryptoKeysResponse = v.InferOutput<
  typeof GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema
>

export const GoogleCloudKmsInventoryV1ProtectedResourceSchema = v.pipe(
  v.partial(
    v.object({
      cloudProduct: v.pipe(
        v.string(),
        v.description('The Cloud product that owns the resource. Example: `compute`'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which this resource was created. The granularity is in seconds. Timestamp.nanos will always be 0.',
        ),
        v.metadata({ readOnly: true }),
      ),
      cryptoKeyVersion: v.pipe(
        v.string(),
        v.description(
          'The name of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key version data to Asset Inventory. If there are multiple key versions protecting the resource, then this is same value as the first element of crypto_key_versions.',
        ),
      ),
      cryptoKeyVersions: v.pipe(
        v.array(v.string()),
        v.description(
          'The names of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key versions data to Asset Inventory. The first element of this field is stored in crypto_key_version.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description("A key-value pair of the resource's labels (v1) to their values."),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Location can be `global`, regional like `us-east1`, or zonal like `us-west1-b`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The full resource name of the resource. Example: `//compute.googleapis.com/projects/my_project_123/zones/zone1/instances/instance1`.',
        ),
      ),
      project: v.pipe(v.string(), v.description('Format: `projects/{PROJECT_NUMBER}`.')),
      projectId: v.pipe(v.string(), v.description('The ID of the project that owns the resource.')),
      resourceType: v.pipe(v.string(), v.description('Example: `compute.googleapis.com/Disk`')),
    }),
  ),
  v.description('Metadata about a resource protected by a Cloud KMS key.'),
)

export type GoogleCloudKmsInventoryV1ProtectedResource = v.InferOutput<
  typeof GoogleCloudKmsInventoryV1ProtectedResourceSchema
>

export const GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema = v.pipe(
  v.partial(
    v.object({
      cloudProducts: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The number of resources protected by the key grouped by Cloud product.'),
      ),
      locations: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The number of resources protected by the key grouped by region.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The full name of the ProtectedResourcesSummary resource. Example: projects/test-project/locations/us/keyRings/test-keyring/cryptoKeys/test-key/protectedResourcesSummary',
        ),
      ),
      projectCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of distinct Cloud projects in the same Cloud organization as the key that have resources protected by the key.',
        ),
      ),
      resourceCount: v.pipe(
        v.string(),
        v.description(
          'The total number of protected resources in the same Cloud organization as the key.',
        ),
      ),
      resourceTypes: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The number of resources protected by the key grouped by resource type.'),
      ),
    }),
  ),
  v.description(
    'Aggregate information about the resources protected by a Cloud KMS key in the same Cloud organization as the key.',
  ),
)

export type GoogleCloudKmsInventoryV1ProtectedResourcesSummary = v.InferOutput<
  typeof GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema
>

export const GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      protectedResources: v.pipe(
        v.array(GoogleCloudKmsInventoryV1ProtectedResourceSchema),
        v.description('Protected resources for this page.'),
      ),
    }),
  ),
  v.description('Response message for KeyTrackingService.SearchProtectedResources.'),
)

export type GoogleCloudKmsInventoryV1SearchProtectedResourcesResponse = v.InferOutput<
  typeof GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema,
})

export const getV1ParentCryptoKeysHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema,
})

export const getV1ScopeProtectedResourcesSearchHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      cryptoKey: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema,
})
