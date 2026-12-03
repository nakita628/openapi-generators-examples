import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeTrialRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeTrialHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeTrial',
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
      'x-amz-target': z.literal('SageMaker.DescribeTrial'),
    }),
  ),
  sValidator('json', DescribeTrialRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
