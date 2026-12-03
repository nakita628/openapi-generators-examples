import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDownloadUrlForLayerRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetDownloadUrlForLayerHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer',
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
        'x-amz-target': "'AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer'",
      }),
    ),
    sValidator('json', GetDownloadUrlForLayerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
