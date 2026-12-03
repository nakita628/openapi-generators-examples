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

export const GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema = Type.Object(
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
    ref: 'GoogleCloudKmsV1KeyOperationAttestationCertificateChains',
    description:
      'Certificate chains needed to verify the attestation. Certificates in chains are PEM-encoded and are ordered based on https://tools.ietf.org/html/rfc5246#section-7.4.2.',
  },
)

export type GoogleCloudKmsV1KeyOperationAttestationCertificateChains = Static<
  typeof GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema
>

export const GoogleCloudKmsV1KeyOperationAttestationSchema = Type.Object(
  {
    certChains: Type.Optional(GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema),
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
    ref: 'GoogleCloudKmsV1KeyOperationAttestation',
    description:
      'Contains an HSM-generated attestation about a key operation. For more information, see [Verifying attestations] (https://cloud.google.com/kms/docs/attest-key).',
  },
)

export type GoogleCloudKmsV1KeyOperationAttestation = Static<
  typeof GoogleCloudKmsV1KeyOperationAttestationSchema
>

export const GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema = Type.Object(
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
    ref: 'GoogleCloudKmsV1ExternalProtectionLevelOptions',
    description:
      'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
  },
)

export type GoogleCloudKmsV1ExternalProtectionLevelOptions = Static<
  typeof GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema
>

export const GoogleCloudKmsV1CryptoKeyVersionSchema = Type.Object(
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
    attestation: Type.Optional(GoogleCloudKmsV1KeyOperationAttestationSchema),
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
    externalProtectionLevelOptions: Type.Optional(
      GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema,
    ),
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
    ref: 'GoogleCloudKmsV1CryptoKeyVersion',
    description:
      'A CryptoKeyVersion represents an individual cryptographic key, and the associated key material. An ENABLED version can be used for cryptographic operations. For security reasons, the raw cryptographic key material represented by a CryptoKeyVersion can never be viewed or exported. It can only be used to encrypt, decrypt, or sign data when an authorized user or application invokes Cloud KMS.',
  },
)

export type GoogleCloudKmsV1CryptoKeyVersion = Static<typeof GoogleCloudKmsV1CryptoKeyVersionSchema>

export const GoogleCloudKmsV1CryptoKeyVersionTemplateSchema = Type.Object(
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
    ref: 'GoogleCloudKmsV1CryptoKeyVersionTemplate',
    description:
      'A CryptoKeyVersionTemplate specifies the properties to use when creating a new CryptoKeyVersion, either manually with CreateCryptoKeyVersion or automatically as a result of auto-rotation.',
  },
)

export type GoogleCloudKmsV1CryptoKeyVersionTemplate = Static<
  typeof GoogleCloudKmsV1CryptoKeyVersionTemplateSchema
>

export const GoogleCloudKmsV1CryptoKeySchema = Type.Object(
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
    primary: Type.Optional(GoogleCloudKmsV1CryptoKeyVersionSchema),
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
    versionTemplate: Type.Optional(GoogleCloudKmsV1CryptoKeyVersionTemplateSchema),
  },
  {
    ref: 'GoogleCloudKmsV1CryptoKey',
    description:
      'A CryptoKey represents a logical key that can be used for cryptographic operations. A CryptoKey is made up of zero or more versions, which represent the actual key material used in cryptographic operations.',
  },
)

export type GoogleCloudKmsV1CryptoKey = Static<typeof GoogleCloudKmsV1CryptoKeySchema>

export const GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema = Type.Object(
  {
    cryptoKeys: Type.Optional(
      Type.Array(GoogleCloudKmsV1CryptoKeySchema, { description: 'The list of CryptoKeys.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token returned from the previous response if the next page is desired.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudKmsInventoryV1ListCryptoKeysResponse',
    description: 'Response message for KeyDashboardService.ListCryptoKeys.',
  },
)

export type GoogleCloudKmsInventoryV1ListCryptoKeysResponse = Static<
  typeof GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema
>

export const GoogleCloudKmsInventoryV1ProtectedResourceSchema = Type.Object(
  {
    cloudProduct: Type.Optional(
      Type.String({ description: 'The Cloud product that owns the resource. Example: `compute`' }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which this resource was created. The granularity is in seconds. Timestamp.nanos will always be 0.',
        readOnly: true,
      }),
    ),
    cryptoKeyVersion: Type.Optional(
      Type.String({
        description:
          'The name of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key version data to Asset Inventory. If there are multiple key versions protecting the resource, then this is same value as the first element of crypto_key_versions.',
      }),
    ),
    cryptoKeyVersions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The names of the Cloud KMS [CryptoKeyVersion](https://cloud.google.com/kms/docs/reference/rest/v1/projects.locations.keyRings.cryptoKeys.cryptoKeyVersions?hl=en) used to protect this resource via CMEK. This field is empty if the Google Cloud product owning the resource does not provide key versions data to Asset Inventory. The first element of this field is stored in crypto_key_version.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: "A key-value pair of the resource's labels (v1) to their values.",
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Location can be `global`, regional like `us-east1`, or zonal like `us-west1-b`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The full resource name of the resource. Example: `//compute.googleapis.com/projects/my_project_123/zones/zone1/instances/instance1`.',
      }),
    ),
    project: Type.Optional(Type.String({ description: 'Format: `projects/{PROJECT_NUMBER}`.' })),
    projectId: Type.Optional(
      Type.String({ description: 'The ID of the project that owns the resource.' }),
    ),
    resourceType: Type.Optional(
      Type.String({ description: 'Example: `compute.googleapis.com/Disk`' }),
    ),
  },
  {
    ref: 'GoogleCloudKmsInventoryV1ProtectedResource',
    description: 'Metadata about a resource protected by a Cloud KMS key.',
  },
)

export type GoogleCloudKmsInventoryV1ProtectedResource = Static<
  typeof GoogleCloudKmsInventoryV1ProtectedResourceSchema
>

export const GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema = Type.Object(
  {
    cloudProducts: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The number of resources protected by the key grouped by Cloud product.',
      }),
    ),
    locations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The number of resources protected by the key grouped by region.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The full name of the ProtectedResourcesSummary resource. Example: projects/test-project/locations/us/keyRings/test-keyring/cryptoKeys/test-key/protectedResourcesSummary',
      }),
    ),
    projectCount: Type.Optional(
      Type.Integer({
        description:
          'The number of distinct Cloud projects in the same Cloud organization as the key that have resources protected by the key.',
      }),
    ),
    resourceCount: Type.Optional(
      Type.String({
        description:
          'The total number of protected resources in the same Cloud organization as the key.',
      }),
    ),
    resourceTypes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The number of resources protected by the key grouped by resource type.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudKmsInventoryV1ProtectedResourcesSummary',
    description:
      'Aggregate information about the resources protected by a Cloud KMS key in the same Cloud organization as the key.',
  },
)

export type GoogleCloudKmsInventoryV1ProtectedResourcesSummary = Static<
  typeof GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema
>

export const GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    protectedResources: Type.Optional(
      Type.Array(GoogleCloudKmsInventoryV1ProtectedResourceSchema, {
        description: 'Protected resources for this page.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudKmsInventoryV1SearchProtectedResourcesResponse',
    description: 'Response message for KeyTrackingService.SearchProtectedResources.',
  },
)

export type GoogleCloudKmsInventoryV1SearchProtectedResourcesResponse = Static<
  typeof GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema
>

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
