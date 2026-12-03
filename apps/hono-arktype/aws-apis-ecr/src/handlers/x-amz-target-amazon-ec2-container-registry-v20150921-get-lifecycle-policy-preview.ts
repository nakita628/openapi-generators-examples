import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetLifecyclePolicyPreviewRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetLifecyclePolicyPreviewHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview',
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'x-amz-target': "'AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview'",
      }),
    ),
    sValidator('json', GetLifecyclePolicyPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
