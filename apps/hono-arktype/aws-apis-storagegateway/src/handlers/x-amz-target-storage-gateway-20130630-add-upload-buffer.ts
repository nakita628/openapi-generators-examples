import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddUploadBufferInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630AddUploadBufferHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.AddUploadBuffer'",
    }),
  ),
  sValidator('json', AddUploadBufferInputSchema),
  (c) => { throw new Error('Not implemented') },
)
