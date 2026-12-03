import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeStudioLifecycleConfigRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeStudioLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig',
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
      'x-amz-target': z.literal('SageMaker.DescribeStudioLifecycleConfig'),
    }),
  ),
  sValidator('json', DescribeStudioLifecycleConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
