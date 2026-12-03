import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PutRegistryScanningConfigurationRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutRegistryScanningConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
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
        'x-amz-target': z.literal(
          'AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
        ),
      }),
    ),
    sValidator('json', PutRegistryScanningConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
