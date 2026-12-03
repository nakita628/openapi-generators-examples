import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CancelRetrievalInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630CancelRetrievalHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.CancelRetrieval',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.CancelRetrieval'),
    }),
  ),
  sValidator('json', CancelRetrievalInputSchema),
  (c) => { throw new Error('Not implemented') },
)
