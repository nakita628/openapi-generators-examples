import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AsymmetricDecryptResponseSchema,
  AsymmetricSignResponseSchema,
  CryptoKeySchema,
  CryptoKeyVersionSchema,
  CryptoKeyVersionTemplateSchema,
  DecryptResponseSchema,
  DigestSchema,
  EkmConnectionSchema,
  EncryptResponseSchema,
  ExternalProtectionLevelOptionsSchema,
  GenerateRandomBytesResponseSchema,
  ImportJobSchema,
  KeyOperationAttestationSchema,
  KeyRingSchema,
  ListCryptoKeyVersionsResponseSchema,
  ListCryptoKeysResponseSchema,
  ListEkmConnectionsResponseSchema,
  ListImportJobsResponseSchema,
  ListKeyRingsResponseSchema,
  ListLocationsResponseSchema,
  MacSignResponseSchema,
  MacVerifyResponseSchema,
  PolicySchema,
  PublicKeySchema,
  ServiceResolverSchema,
  TestIamPermissionsResponseSchema,
  VerifyConnectivityResponseSchema,
  WrappingPublicKeySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1LocationGenerateRandomBytes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        location: 'string',
        'lengthBytes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The length in bytes of the amount of randomness to retrieve. Minimum 8 bytes, maximum 1024 bytes.',
        ),
        'protectionLevel?': type(
          "'PROTECTION_LEVEL_UNSPECIFIED' | 'SOFTWARE' | 'HSM' | 'EXTERNAL' | 'EXTERNAL_VPC'",
        ).describe(
          'The ProtectionLevel to use when generating the random data. Currently, only HSM protection level is supported.',
        ),
      }),
    )
    .output(GenerateRandomBytesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(ImportJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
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
            'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
          ),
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
      }),
    )
    .output(CryptoKeyVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NamePublicKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(PublicKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAsymmetricDecrypt: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'ciphertext?': type('string').describe(
          "Required. The data encrypted with the named CryptoKeyVersion's public key using OAEP.",
        ),
        'ciphertextCrc32c?': type('string').describe(
          'Optional. An optional CRC32C checksum of the AsymmetricDecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received AsymmetricDecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricDecryptRequest.ciphertext) is equal to AsymmetricDecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
        ),
      }),
    )
    .output(AsymmetricDecryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAsymmetricSign: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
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
      }),
    )
    .output(AsymmetricSignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDecrypt: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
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
      }),
    )
    .output(DecryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDestroy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(CryptoKeyVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameEncrypt: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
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
      }),
    )
    .output(EncryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameMacSign: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'data?': type('string').describe(
          'Required. The data to sign. The MAC tag is computed over this data field based on the specific algorithm.',
        ),
        'dataCrc32c?': type('string').describe(
          'Optional. An optional CRC32C checksum of the MacSignRequest.data. If specified, KeyManagementService will verify the integrity of the received MacSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacSignRequest.data) is equal to MacSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
        ),
      }),
    )
    .output(MacSignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameMacVerify: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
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
      }),
    )
    .output(MacVerifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRestore: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(CryptoKeyVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUpdatePrimaryVersion: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'cryptoKeyVersionId?': type('string').describe(
          'Required. The id of the child CryptoKeyVersion to use as primary.',
        ),
      }),
    )
    .output(CryptoKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameVerifyConnectivity: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(VerifyConnectivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCryptoKeyVersions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'view?': "'CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED' | 'FULL'",
      }),
    )
    .output(ListCryptoKeyVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCryptoKeyVersions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
            'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
          ),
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
      }),
    )
    .output(CryptoKeyVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCryptoKeyVersionsImport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(CryptoKeyVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCryptoKeys: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'versionView?': "'CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED' | 'FULL'",
      }),
    )
    .output(ListCryptoKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCryptoKeys: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'cryptoKeyId?': 'string',
        'skipInitialVersionCreation?': 'boolean',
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
      }),
    )
    .output(CryptoKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEkmConnections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListEkmConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEkmConnections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'ekmConnectionId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time at which the EkmConnection was created.',
        ),
        'cryptoSpacePath?': type('string').describe(
          'Optional. Identifies the EKM Crypto Space that this EkmConnection maps to. Note: This field is required if KeyManagementMode is CLOUD_KMS.',
        ),
        'etag?': type('string').describe('Optional. Etag of the currently stored EkmConnection.'),
        'keyManagementMode?': type(
          "'KEY_MANAGEMENT_MODE_UNSPECIFIED' | 'MANUAL' | 'CLOUD_KMS'",
        ).describe(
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
      }),
    )
    .output(EkmConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentImportJobs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListImportJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentImportJobs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'importJobId?': 'string',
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
        ).describe(
          'Required. Immutable. The wrapping method to be used for incoming key material.',
        ),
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
        ).describe(
          'Output only. The current state of the ImportJob, indicating if it can be used.',
        ),
      }),
    )
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentKeyRings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListKeyRingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeyRings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'keyRingId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time at which this KeyRing was created.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name for the KeyRing in the format `projects/*/locations/*/keyRings/*`.',
        ),
      }),
    )
    .output(KeyRingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'options.requestedPolicyVersion?': 'number.integer',
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'policy?': PolicySchema.describe(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
        'updateMask?': type('string').describe(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'permissions?': type('string[]').describe(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
