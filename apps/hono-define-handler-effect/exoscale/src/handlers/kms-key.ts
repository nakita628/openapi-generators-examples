import { Hono } from 'hono'
import {
  postKmsKeyIdDisableKeyRotationHandler,
  getKmsKeyIdHandler,
  postKmsKeyIdEnableHandler,
  getKmsKeyIdListKeyRotationsHandler,
  postKmsKeyIdEnableKeyRotationHandler,
  postKmsKeyIdRotateHandler,
  postKmsKeyIdDecryptHandler,
  postKmsKeyIdDisableHandler,
  postKmsKeyIdEncryptHandler,
  getKmsKeyHandler,
  postKmsKeyHandler,
  postKmsKeyIdScheduleDeletionHandler,
  postKmsKeyIdReEncryptHandler,
  postKmsKeyIdReplicateHandler,
  postKmsKeyIdCancelDeletionHandler,
  postKmsKeyIdGenerateDataKeyHandler,
} from '../routes'

export const kmsKeyHandler = new Hono()
  .post(
    '/kms-key/:id/disable-key-rotation',
    postKmsKeyIdDisableKeyRotationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kms-key/:id',
    getKmsKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/enable',
    postKmsKeyIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kms-key/:id/list-key-rotations',
    getKmsKeyIdListKeyRotationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/enable-key-rotation',
    postKmsKeyIdEnableKeyRotationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/rotate',
    postKmsKeyIdRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/decrypt',
    postKmsKeyIdDecryptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/disable',
    postKmsKeyIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/encrypt',
    postKmsKeyIdEncryptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kms-key',
    getKmsKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key',
    postKmsKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/schedule-deletion',
    postKmsKeyIdScheduleDeletionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/re-encrypt',
    postKmsKeyIdReEncryptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/replicate',
    postKmsKeyIdReplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/cancel-deletion',
    postKmsKeyIdCancelDeletionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kms-key/:id/generate-data-key',
    postKmsKeyIdGenerateDataKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
