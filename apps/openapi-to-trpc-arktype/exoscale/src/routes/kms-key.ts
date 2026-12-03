import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateKmsKeyRequestSchema,
  CreateKmsKeyResponseSchema,
  DecryptResponseSchema,
  DisableKmsKeyRotationResponseSchema,
  EnableKmsKeyRotationResponseSchema,
  EncryptResponseSchema,
  GenerateDataKeyResponseSchema,
  GetKmsKeyResponseSchema,
  ListKmsKeyRotationsResponseSchema,
  ListKmsKeysResponseSchema,
  ReEncryptResponseSchema,
  RotateKmsKeyResponseSchema,
  ScheduleKmsKeyDeletionResponseSchema,
  SuccessResponseSchema,
} from '../components'

const t = initTRPC.create()

export const kmsKeyRouter = t.router({
  postKmsKeyIdDisableKeyRotation: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DisableKmsKeyRotationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKeyId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GetKmsKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEnable: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKeyIdListKeyRotations: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ListKmsKeyRotationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEnableKeyRotation: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'rotation-period?': type('number.integer >= 90 & number.integer <= 2560').describe(
          'The number of days between each automatic key rotation.',
        ),
      }),
    )
    .output(EnableKmsKeyRotationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdRotate: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(RotateKmsKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdDecrypt: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'encryption-context?': type('string | null').describe(
          'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
        ),
        ciphertext: type('string').describe(
          'The Base64-encoded ciphertext payload to be decrypted.',
        ),
      }),
    )
    .output(DecryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdDisable: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEncrypt: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'encryption-context?': type('string | null').describe(
          'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
        ),
        plaintext: type('string').describe(
          'The Base64-encoded plaintext data you wish to encrypt.',
        ),
      }),
    )
    .output(EncryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKey: t.procedure.output(ListKmsKeysResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postKmsKey: t.procedure
    .input(CreateKmsKeyRequestSchema)
    .output(CreateKmsKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdScheduleDeletion: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'delay-days?': type('number.integer >= 7 & number.integer <= 30').describe(
          'Number of days to wait until deletion is final.',
        ),
      }),
    )
    .output(ScheduleKmsKeyDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdReEncrypt: t.procedure
    .input(
      type({
        id: 'string.uuid',
        source: type({
          key: type('string.uuid').describe(
            'The ID of the source key currently protecting the data payload.',
          ),
          'encryption-context?': type('string | null').describe(
            'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
          ),
          ciphertext: type('string').describe(
            'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
          ),
        }),
        destination: type({
          key: type('string.uuid').describe(
            'The ID of the target key chosen to encapsulate the newly shifted data translation.',
          ),
          'encryption-context?': type('string | null').describe(
            'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
          ),
        }),
      }),
    )
    .output(ReEncryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdReplicate: t.procedure
    .input(
      type({
        id: 'string.uuid',
        zone: type('string').describe(
          'The targeted cloud zone where the KMS key should be replicated.',
        ),
      }),
    )
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdCancelDeletion: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdGenerateDataKey: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'key-spec?': "'AES-256'",
        'bytes-count?': 'number.integer >= 1 & number.integer <= 1024',
        'encryption-context?': type('string | null').describe(
          'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
        ),
      }),
    )
    .output(GenerateDataKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
