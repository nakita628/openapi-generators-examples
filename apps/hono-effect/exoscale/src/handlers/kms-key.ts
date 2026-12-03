import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  GenerateDataKeyRequestSchema,
  EnableKmsKeyRotationRequestSchema,
  ReplicateKmsKeyRequestSchema,
  EncryptRequestSchema,
  DecryptRequestSchema,
  ScheduleKmsKeyDeletionRequestSchema,
  CreateKmsKeyRequestSchema,
  ReEncryptRequestSchema,
} from '../components'

export const kmsKeyHandler = new Hono()
  .post(
    '/kms-key/:id/disable-key-rotation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kms-key/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kms-key/:id/list-key-rotations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/enable-key-rotation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnableKmsKeyRotationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/rotate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/decrypt',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DecryptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/encrypt',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EncryptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/kms-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/kms-key',
    sValidator('json', Schema.toStandardSchemaV1(CreateKmsKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/schedule-deletion',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScheduleKmsKeyDeletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/re-encrypt',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReEncryptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/replicate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReplicateKmsKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/cancel-deletion',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/generate-data-key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenerateDataKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
