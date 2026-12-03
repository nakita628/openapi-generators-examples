import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema = z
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

export type GoogleCloudKmsV1KeyOperationAttestationCertificateChains = z.infer<
  typeof GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema
>

export const GoogleCloudKmsV1KeyOperationAttestationSchema = z
  .object({
    certChains: GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema.meta({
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

export type GoogleCloudKmsV1KeyOperationAttestation = z.infer<
  typeof GoogleCloudKmsV1KeyOperationAttestationSchema
>

export const GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema = z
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

export type GoogleCloudKmsV1ExternalProtectionLevelOptions = z.infer<
  typeof GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema
>

export const GoogleCloudKmsV1CryptoKeyVersionSchema = z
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
    attestation: GoogleCloudKmsV1KeyOperationAttestationSchema.meta({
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
    externalProtectionLevelOptions: GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema.meta({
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

export type GoogleCloudKmsV1CryptoKeyVersion = z.infer<
  typeof GoogleCloudKmsV1CryptoKeyVersionSchema
>

export const GoogleCloudKmsV1CryptoKeyVersionTemplateSchema = z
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

export type GoogleCloudKmsV1CryptoKeyVersionTemplate = z.infer<
  typeof GoogleCloudKmsV1CryptoKeyVersionTemplateSchema
>

export const GoogleCloudKmsV1CryptoKeySchema = z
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
    primary: GoogleCloudKmsV1CryptoKeyVersionSchema.meta({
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
    versionTemplate: GoogleCloudKmsV1CryptoKeyVersionTemplateSchema.meta({
      description:
        'A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A CryptoKey represents a logical key that can be used for cryptographic operations. A CryptoKey is made up of zero or more versions, which represent the actual key material used in cryptographic operations.',
  })

export type GoogleCloudKmsV1CryptoKey = z.infer<typeof GoogleCloudKmsV1CryptoKeySchema>

export const GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema = z
  .object({
    cryptoKeys: z
      .array(GoogleCloudKmsV1CryptoKeySchema)
      .meta({ description: 'The list of CryptoKeys.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The page token returned from the previous response if the next page is desired.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyDashboardService.ListCryptoKeys.' })

export type GoogleCloudKmsInventoryV1ListCryptoKeysResponse = z.infer<
  typeof GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema
>

export const GoogleCloudKmsInventoryV1ProtectedResourceSchema = z
  .object({
    cloudProduct: z
      .string()
      .meta({ description: 'The Cloud product that owns the resource. Example: `compute`' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which this resource was created. The granularity is in seconds. Timestamp.nanos will always be 0.',
        readOnly: true,
      })
      .exactOptional(),
    cryptoKeyVersion: z
      .string()
      .meta({
        description:
          'The name of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key version data to Asset Inventory. If there are multiple key versions protecting the resource, then this is same value as the first element of crypto_key_versions.',
      })
      .exactOptional(),
    cryptoKeyVersions: z
      .array(z.string())
      .meta({
        description:
          'The names of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key versions data to Asset Inventory. The first element of this field is stored in crypto_key_version.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: "A key-value pair of the resource's labels (v1) to their values." })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Location can be `global`, regional like `us-east1`, or zonal like `us-west1-b`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The full resource name of the resource. Example: `//compute.googleapis.com/projects/my_project_123/zones/zone1/instances/instance1`.',
      })
      .exactOptional(),
    project: z
      .string()
      .meta({ description: 'Format: `projects/{PROJECT_NUMBER}`.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'The ID of the project that owns the resource.' })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({ description: 'Example: `compute.googleapis.com/Disk`' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about a resource protected by a Cloud KMS key.' })

export type GoogleCloudKmsInventoryV1ProtectedResource = z.infer<
  typeof GoogleCloudKmsInventoryV1ProtectedResourceSchema
>

export const GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema = z
  .object({
    cloudProducts: z
      .record(z.string(), z.string())
      .meta({
        description: 'The number of resources protected by the key grouped by Cloud product.',
      })
      .exactOptional(),
    locations: z
      .record(z.string(), z.string())
      .meta({ description: 'The number of resources protected by the key grouped by region.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The full name of the ProtectedResourcesSummary resource. Example: projects/test-project/locations/us/keyRings/test-keyring/cryptoKeys/test-key/protectedResourcesSummary',
      })
      .exactOptional(),
    projectCount: z
      .int32()
      .meta({
        description:
          'The number of distinct Cloud projects in the same Cloud organization as the key that have resources protected by the key.',
      })
      .exactOptional(),
    resourceCount: z
      .string()
      .meta({
        description:
          'The total number of protected resources in the same Cloud organization as the key.',
      })
      .exactOptional(),
    resourceTypes: z
      .record(z.string(), z.string())
      .meta({
        description: 'The number of resources protected by the key grouped by resource type.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Aggregate information about the resources protected by a Cloud KMS key in the same Cloud organization as the key.',
  })

export type GoogleCloudKmsInventoryV1ProtectedResourcesSummary = z.infer<
  typeof GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema
>

export const GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    protectedResources: z
      .array(GoogleCloudKmsInventoryV1ProtectedResourceSchema)
      .meta({ description: 'Protected resources for this page.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for KeyTrackingService.SearchProtectedResources.' })

export type GoogleCloudKmsInventoryV1SearchProtectedResourcesResponse = z.infer<
  typeof GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema
>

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
  response: GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema,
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema,
})

export const getV1ScopeProtectedResourcesSearchHandler = defineHandler({
  param: z.object({ scope: z.string() }),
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
    cryptoKey: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema,
})
