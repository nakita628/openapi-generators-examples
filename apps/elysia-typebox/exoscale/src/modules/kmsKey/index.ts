import { Elysia } from 'elysia'
import {
  CreateKmsKeyRequestSchema,
  CreateKmsKeyResponseSchema,
  DecryptRequestSchema,
  DecryptResponseSchema,
  DisableKmsKeyRotationResponseSchema,
  EnableKmsKeyRotationRequestSchema,
  EnableKmsKeyRotationResponseSchema,
  EncryptRequestSchema,
  EncryptResponseSchema,
  ErrorResponseSchema,
  GenerateDataKeyRequestSchema,
  GenerateDataKeyResponseSchema,
  GetKmsKeyResponseSchema,
  KeyMaterialSchema,
  KeyRotationConfigSchema,
  ListKmsKeyRotationsResponseSchema,
  ListKmsKeyRotationsResponseEntrySchema,
  ListKmsKeysResponseSchema,
  ListKmsKeysResponseEntrySchema,
  ReEncryptRequestSchema,
  ReEncryptResponseSchema,
  ReplicaFailureSchema,
  ReplicaStateSchema,
  ReplicateKmsKeyRequestSchema,
  RevisionStampSchema,
  RotateKmsKeyResponseSchema,
  ScheduleKmsKeyDeletionRequestSchema,
  ScheduleKmsKeyDeletionResponseSchema,
  SuccessResponseSchema,
} from '../../components/schemas'
import { KmsKeyModel } from './model'

export const kmsKey = new Elysia()
  .model({
    CreateKmsKeyRequest: CreateKmsKeyRequestSchema,
    CreateKmsKeyResponse: CreateKmsKeyResponseSchema,
    DecryptRequest: DecryptRequestSchema,
    DecryptResponse: DecryptResponseSchema,
    DisableKmsKeyRotationResponse: DisableKmsKeyRotationResponseSchema,
    EnableKmsKeyRotationRequest: EnableKmsKeyRotationRequestSchema,
    EnableKmsKeyRotationResponse: EnableKmsKeyRotationResponseSchema,
    EncryptRequest: EncryptRequestSchema,
    EncryptResponse: EncryptResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    GenerateDataKeyRequest: GenerateDataKeyRequestSchema,
    GenerateDataKeyResponse: GenerateDataKeyResponseSchema,
    GetKmsKeyResponse: GetKmsKeyResponseSchema,
    KeyMaterial: KeyMaterialSchema,
    KeyRotationConfig: KeyRotationConfigSchema,
    ListKmsKeyRotationsResponse: ListKmsKeyRotationsResponseSchema,
    ListKmsKeyRotationsResponseEntry: ListKmsKeyRotationsResponseEntrySchema,
    ListKmsKeysResponse: ListKmsKeysResponseSchema,
    ListKmsKeysResponseEntry: ListKmsKeysResponseEntrySchema,
    ReEncryptRequest: ReEncryptRequestSchema,
    ReEncryptResponse: ReEncryptResponseSchema,
    ReplicaFailure: ReplicaFailureSchema,
    ReplicaState: ReplicaStateSchema,
    ReplicateKmsKeyRequest: ReplicateKmsKeyRequestSchema,
    RevisionStamp: RevisionStampSchema,
    RotateKmsKeyResponse: RotateKmsKeyResponseSchema,
    ScheduleKmsKeyDeletionRequest: ScheduleKmsKeyDeletionRequestSchema,
    ScheduleKmsKeyDeletionResponse: ScheduleKmsKeyDeletionResponseSchema,
    SuccessResponse: SuccessResponseSchema,
  })
  .post('/kms-key/:id/disable-key-rotation', ({ params }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.disableKmsKeyRotationParams,
    response: { 200: 'DisableKmsKeyRotationResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'Disable Key Rotation',
      description: 'Disable the periodic rotation of a KMS Key.',
      operationId: 'disable-kms-key-rotation',
    },
  })
  .get('/kms-key/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.getKmsKeyParams,
    response: { 200: 'GetKmsKeyResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'Get KMS Key',
      description: 'Retrieve KMS Key details.',
      operationId: 'get-kms-key',
    },
  })
  .post('/kms-key/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.enableKmsKeyParams,
    response: { 200: 'SuccessResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'Enable KMS Key',
      description:
        'Enables a KMS Key by setting its state to "enabled". It restores the ability to fully use the KMS key for cryptographic operations and key lifecycle operations.',
      operationId: 'enable-kms-key',
    },
  })
  .get('/kms-key/:id/list-key-rotations', ({ params }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.listKmsKeyRotationsParams,
    response: { 200: 'ListKmsKeyRotationsResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'List KMS Key Rotations',
      description: 'List all the key material versions of a KMS Key.',
      operationId: 'list-kms-key-rotations',
    },
  })
  .post('/kms-key/:id/enable-key-rotation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.enableKmsKeyRotationParams,
    body: 'EnableKmsKeyRotationRequest',
    response: { 200: 'EnableKmsKeyRotationResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'Enable Key Rotation',
      description: 'Enable the periodic rotation of a KMS Key.',
      operationId: 'enable-kms-key-rotation',
    },
  })
  .post('/kms-key/:id/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.rotateKmsKeyParams,
    response: { 200: 'RotateKmsKeyResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'Rotate Key',
      description: 'Performs an immediate rotation of the key material for a symmetric key.',
      operationId: 'rotate-kms-key',
    },
  })
  .post('/kms-key/:id/decrypt', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.decryptParams,
    body: 'DecryptRequest',
    response: { 200: 'DecryptResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['crypto'],
      summary: 'Decrypt',
      description: 'Decrypts a ciphertext.',
      operationId: 'decrypt',
    },
  })
  .post('/kms-key/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.disableKmsKeyParams,
    response: { 200: 'SuccessResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'Disable KMS Key',
      description:
        'Disables a KMS Key by setting its state to "disabled". This prevents the use of the KMS key for cryptographic and key lifecycle operations.',
      operationId: 'disable-kms-key',
    },
  })
  .post('/kms-key/:id/encrypt', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.encryptParams,
    body: 'EncryptRequest',
    response: { 200: 'EncryptResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['crypto'],
      summary: 'Encrypt',
      description: 'Encrypts a plaintext.',
      operationId: 'encrypt',
    },
  })
  .get('/kms-key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListKmsKeysResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'List KMS Keys',
      description: 'Lists all KMS Keys in your organization in a given zone.',
      operationId: 'list-kms-keys',
    },
  })
  .post('/kms-key', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateKmsKeyRequest',
    response: { 200: 'CreateKmsKeyResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'Create KMS Key',
      description:
        'Create a customer-managed unique KMS Key in your organization. A KMS Key is a logical representation of a cryptographic key material. It also includes metadata such as a UUID, a name and its state.',
      operationId: 'create-kms-key',
    },
  })
  .post('/kms-key/:id/schedule-deletion', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.scheduleKmsKeyDeletionParams,
    body: 'ScheduleKmsKeyDeletionRequest',
    response: { 200: 'ScheduleKmsKeyDeletionResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'Schedule KMS Key Deletion',
      description:
        'Schedules a KMS key for deletion after a delay. You can specify a delay of 7-30 days.',
      operationId: 'schedule-kms-key-deletion',
    },
  })
  .post('/kms-key/:id/re-encrypt', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.reEncryptParams,
    body: 'ReEncryptRequest',
    response: { 200: 'ReEncryptResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['crypto'],
      summary: 'Re-encrypt',
      description:
        'Decrypts an existing ciphertext using its original key material and re-encrypts the underlying plaintext using a specified KMS key or the latest key material of the same KMS Key.',
      operationId: 're-encrypt',
    },
  })
  .post('/kms-key/:id/replicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.replicateKmsKeyParams,
    body: 'ReplicateKmsKeyRequest',
    response: { 200: 'SuccessResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'Replicate KMS Key',
      description: 'Replicate a KMS key to a target zone.',
      operationId: 'replicate-kms-key',
    },
  })
  .post('/kms-key/:id/cancel-deletion', ({ params }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.cancelKmsKeyDeletionParams,
    response: { 200: 'SuccessResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['kms-key'],
      summary: 'Cancel KMS Key Deletion',
      description: 'Cancels the scheduled deletion of a KMS Key.',
      operationId: 'cancel-kms-key-deletion',
    },
  })
  .post('/kms-key/:id/generate-data-key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KmsKeyModel.generateDataKeyParams,
    body: 'GenerateDataKeyRequest',
    response: { 200: 'GenerateDataKeyResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['crypto'],
      summary: 'Generate Data Encryption Key',
      description: 'Generate a Data Encryption Key from a given KMS Key.',
      operationId: 'generate-data-key',
    },
  })
