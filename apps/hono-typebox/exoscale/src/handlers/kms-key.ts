import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kms-key/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kms-key/:id/list-key-rotations',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/enable-key-rotation',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', EnableKmsKeyRotationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/rotate',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/decrypt',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DecryptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/encrypt',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', EncryptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/kms-key', (c) => { throw new Error('Not implemented') })
  .post('/kms-key', tbValidator('json', CreateKmsKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/kms-key/:id/schedule-deletion',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ScheduleKmsKeyDeletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/re-encrypt',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ReEncryptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/replicate',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ReplicateKmsKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/cancel-deletion',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kms-key/:id/generate-data-key',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', GenerateDataKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
