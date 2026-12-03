import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTagsForResourceInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListTagsForResource',
  sValidator('query', type({ 'Limit?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'StorageGateway_20130630.ListTagsForResource'",
    }),
  ),
  sValidator('json', ListTagsForResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
