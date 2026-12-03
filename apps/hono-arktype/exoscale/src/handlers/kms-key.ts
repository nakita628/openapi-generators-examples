import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/kms-key/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post('/kms-key/:id/enable', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/kms-key/:id/list-key-rotations',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/enable-key-rotation',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', EnableKmsKeyRotationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/kms-key/:id/rotate', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/kms-key/:id/decrypt',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', DecryptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/kms-key/:id/disable', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/kms-key/:id/encrypt',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', EncryptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/kms-key', (c) => { throw new Error('Not implemented') })
  .post('/kms-key', sValidator('json', CreateKmsKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/kms-key/:id/schedule-deletion',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ScheduleKmsKeyDeletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/re-encrypt',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ReEncryptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/replicate',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ReplicateKmsKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/kms-key/:id/cancel-deletion', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/kms-key/:id/generate-data-key',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', GenerateDataKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
