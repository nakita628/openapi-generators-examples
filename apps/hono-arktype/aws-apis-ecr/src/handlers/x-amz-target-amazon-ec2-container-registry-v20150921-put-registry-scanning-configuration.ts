import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutRegistryScanningConfigurationRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutRegistryScanningConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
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
        'x-amz-target': "'AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration'",
      }),
    ),
    sValidator('json', PutRegistryScanningConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
