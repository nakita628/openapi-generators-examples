import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateContainerInstancesStateRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateContainerInstancesStateHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState',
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
          'AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState',
        ),
      }),
    ),
    sValidator('json', UpdateContainerInstancesStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
