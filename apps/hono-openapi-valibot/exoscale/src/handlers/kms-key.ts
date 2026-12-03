import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EncryptResponseSchema,
  ScheduleKmsKeyDeletionResponseSchema,
  GenerateDataKeyRequestSchema,
  EnableKmsKeyRotationRequestSchema,
  ReplicateKmsKeyRequestSchema,
  DisableKmsKeyRotationResponseSchema,
  GenerateDataKeyResponseSchema,
  ErrorResponseSchema,
  SuccessResponseSchema,
  EncryptRequestSchema,
  ReEncryptResponseSchema,
  DecryptRequestSchema,
  DecryptResponseSchema,
  ScheduleKmsKeyDeletionRequestSchema,
  CreateKmsKeyRequestSchema,
  GetKmsKeyResponseSchema,
  CreateKmsKeyResponseSchema,
  EnableKmsKeyRotationResponseSchema,
  RotateKmsKeyResponseSchema,
  ListKmsKeyRotationsResponseSchema,
  ReEncryptRequestSchema,
  ListKmsKeysResponseSchema,
} from '../components'

export const kmsKeyHandler = new Hono()
  .post(
    '/kms-key/:id/disable-key-rotation',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'Key rotation disabled',
          content: {
            'application/json': { schema: resolver(DisableKmsKeyRotationResponseSchema) },
          },
        },
        '400': {
          description:
            '### Errors\n\nInvalid Origin: The request was rejected because automatic key rotation can only be enabled on a KMS key with origin "exoscale-kms".\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nNot on Default: The request was rejected because the operation is not allowed on the default key.\n\nNot on Replica: The request was rejectde because the operation is not allowed on a replica.\n\nKey is Pending Deletion: The request was rejected because it was performed on a key that is pending deletion.\n\nKey is Disabled: The request was rejected because the specified KMS key is disabled.\n\nInvalid Usage: The request was rejected because the operation is only allowed on symmetric keys with usage "encrypt-decrypt".\n\nConflict: The request was rejected because the automatic rotation is already enabled for this KMS Key.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'Disable the periodic rotation of a KMS Key.',
      summary: 'Disable Key Rotation',
      operationId: 'disable-kms-key-rotation',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kms-key/:id',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'KMS Key Details',
          content: { 'application/json': { schema: resolver(GetKmsKeyResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'Retrieve KMS Key details.',
      summary: 'Get KMS Key',
      operationId: 'get-kms-key',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/enable',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'Key enabled',
          content: { 'application/json': { schema: resolver(SuccessResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nKey is Pending Deletion: The request was rejected because it was performed on a key that is pending deletion.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description:
        'Enables a KMS Key by setting its state to "enabled". It restores the ability to fully use the KMS key for cryptographic operations and key lifecycle operations.',
      summary: 'Enable KMS Key',
      operationId: 'enable-kms-key',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kms-key/:id/list-key-rotations',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'The list of all historical rotations for the requested KMS key.',
          content: { 'application/json': { schema: resolver(ListKmsKeyRotationsResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'List all the key material versions of a KMS Key.',
      summary: 'List KMS Key Rotations',
      operationId: 'list-kms-key-rotations',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/enable-key-rotation',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'Periodic key rotation enabled',
          content: { 'application/json': { schema: resolver(EnableKmsKeyRotationResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nInvalid Origin: The request was rejected because automatic key rotation can only be enabled on a KMS key with origin "exoscale-kms".\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nNot on Default: The request was rejected because the operation is not allowed on the default key.\n\nNot on Replica: The request was rejectde because the operation is not allowed on a replica.\n\nKey is Pending Deletion: The request was rejected because it was performed on a key that is pending deletion.\n\nKey is Disabled: The request was rejected because the specified KMS key is disabled.\n\nInvalid Usage: The request was rejected because the operation is only allowed on symmetric keys with usage "encrypt-decrypt".\n\nConflict: The request was rejected because the automatic rotation is already enabled for this KMS Key.\n\nBad Request: The request was rejected because of an invalid request body or path parameter.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'Enable the periodic rotation of a KMS Key.',
      summary: 'Enable Key Rotation',
      operationId: 'enable-kms-key-rotation',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', EnableKmsKeyRotationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/rotate',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'Key rotated',
          content: { 'application/json': { schema: resolver(RotateKmsKeyResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nKey is Pending Deletion: The request was rejected because it was performed on a key that is pending deletion.\n\nNot on a Replica: The request was rejected because the operation is not allowed on a replica.\n\nInvalid Usage: The request was rejected because the operation is only allowed on symmetric keys with usage "encrypt-decrypt".\n\nKey is Disabled: The request was rejected because the specified KMS key is disabled.\n\nManual Rotation Limit: The request was rejected because you reached your limit of 10 manual rotations per key for this KMS key.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'Performs an immediate rotation of the key material for a symmetric key.',
      summary: 'Rotate Key',
      operationId: 'rotate-kms-key',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/decrypt',
    describeRoute({
      tags: ['crypto'],
      responses: {
        '200': {
          description: 'Base64 encoded plaintext.',
          content: { 'application/json': { schema: resolver(DecryptResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nKey is Disabled: The request was rejected because the specified KMS key is disabled.\n\nInvalid Usage: The request was rejected because the operation is only allowed on symmetric keys with usage "encrypt-decrypt".\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'Decrypts a ciphertext.',
      summary: 'Decrypt',
      operationId: 'decrypt',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', DecryptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/disable',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'Key disabled',
          content: { 'application/json': { schema: resolver(SuccessResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nKey is Pending Deletion: The request was rejected because it was performed on a key that is pending deletion.\n\nNot on Default: The request was rejected because the operation is not allowed on the default key.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description:
        'Disables a KMS Key by setting its state to "disabled". This prevents the use of the KMS key for cryptographic and key lifecycle operations.',
      summary: 'Disable KMS Key',
      operationId: 'disable-kms-key',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/encrypt',
    describeRoute({
      tags: ['crypto'],
      responses: {
        '200': {
          description: 'Base64 encoded ciphertext',
          content: { 'application/json': { schema: resolver(EncryptResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nKey is Disabled: The request was rejected because the specified KMS key is disabled.\n\nInvalid Usage: The request was rejected because the operation is only allowed on symmetric keys with usage "encrypt-decrypt".\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'Encrypts a plaintext.',
      summary: 'Encrypt',
      operationId: 'encrypt',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', EncryptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kms-key',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'A list of all KMS keys in the target zone',
          content: { 'application/json': { schema: resolver(ListKmsKeysResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nBad Request: The request was rejected because of an invalid request body or path parameter.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'Lists all KMS Keys in your organization in a given zone.',
      summary: 'List KMS Keys',
      operationId: 'list-kms-keys',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'Created new KMS key',
          content: { 'application/json': { schema: resolver(CreateKmsKeyResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nName Conflict: The request was rejected because a key with the same name already exists in the target zone.\n\nBad Request: The request was rejected because of an invalid request body or path parameter.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description:
        'Create a customer-managed unique KMS Key in your organization. A KMS Key is a logical representation of a cryptographic key material. It also includes metadata such as a UUID, a name and its state.',
      summary: 'Create KMS Key',
      operationId: 'create-kms-key',
    }),
    validator('json', CreateKmsKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/schedule-deletion',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'Key deletion scheduled',
          content: {
            'application/json': { schema: resolver(ScheduleKmsKeyDeletionResponseSchema) },
          },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nNot on Default: The request was rejected because the operation is not allowed on the default key.\n\nNot on Replica: The request was rejectde because the operation is not allowed on a replica.\n\nBad Request: The request was rejected because of an invalid request body or path parameter.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description:
        'Schedules a KMS key for deletion after a delay. You can specify a delay of 7-30 days.',
      summary: 'Schedule KMS Key Deletion',
      operationId: 'schedule-kms-key-deletion',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ScheduleKmsKeyDeletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/re-encrypt',
    describeRoute({
      tags: ['crypto'],
      responses: {
        '200': {
          description: 'Base64 encoded ciphertext',
          content: { 'application/json': { schema: resolver(ReEncryptResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nKey is Disabled: The request was rejected because the specified KMS key is disabled.\n\nNot on Default: The request was rejected because the operation is not allowed on the default key.\n\nBad Request: The request was rejected because of an invalid request body or path parameter.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description:
        'Decrypts an existing ciphertext using its original key material and re-encrypts the underlying plaintext using a specified KMS key or the latest key material of the same KMS Key.',
      summary: 'Re-encrypt',
      operationId: 're-encrypt',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ReEncryptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/replicate',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'Key replication target registered',
          content: { 'application/json': { schema: resolver(SuccessResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nKey is Pending Deletion: The request was rejected because it was performed on a key that is pending deletion.\n\nNot on Default: The request was rejected because the operation is not allowed on the default key.\n\nNot Multizone: The request was rejected because the KMS key is not a multi-zone key.\n\nConflict: The request was rejected because the key is already replicated in the target zone.\n\nInvalid Argument: The request was rejected because the target zone is invalid.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'Replicate a KMS key to a target zone.',
      summary: 'Replicate KMS Key',
      operationId: 'replicate-kms-key',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ReplicateKmsKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/cancel-deletion',
    describeRoute({
      tags: ['kms-key'],
      responses: {
        '200': {
          description: 'Key deletion cancelled',
          content: { 'application/json': { schema: resolver(SuccessResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nNot on Replica: The request was rejectde because the operation is not allowed on a replica.\n\nNot Pending Deletion: The request was rejected because the key is not pending deletion.\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'Cancels the scheduled deletion of a KMS Key.',
      summary: 'Cancel KMS Key Deletion',
      operationId: 'cancel-kms-key-deletion',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/generate-data-key',
    describeRoute({
      tags: ['crypto'],
      responses: {
        '200': {
          description:
            'Data Encryption Key in the clear and in its base64 encoded encrypted format.',
          content: { 'application/json': { schema: resolver(GenerateDataKeyResponseSchema) } },
        },
        '400': {
          description:
            '### Errors\n\nKey Not Found: The request was rejected because the specified KMS Key could not be found.\n\nKey is Disabled: The request was rejected because the specified KMS key is disabled.\n\nInvalid Usage: The request was rejected because the operation is only allowed on symmetric keys with usage "encrypt-decrypt".\n',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      description: 'Generate a Data Encryption Key from a given KMS Key.',
      summary: 'Generate Data Encryption Key',
      operationId: 'generate-data-key',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', GenerateDataKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
