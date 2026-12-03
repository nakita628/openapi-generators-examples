import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribePiiEntitiesDetectionJobRequestSchema } from '../components'

export const xAmzTargetComprehend20171127DescribePiiEntitiesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribePiiEntitiesDetectionJob',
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
      'x-amz-target': z.literal('Comprehend_20171127.DescribePiiEntitiesDetectionJob'),
    }),
  ),
  sValidator('json', DescribePiiEntitiesDetectionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
