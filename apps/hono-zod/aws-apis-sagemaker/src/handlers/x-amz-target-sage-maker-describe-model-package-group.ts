import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeModelPackageGroupInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeModelPackageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelPackageGroup',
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
      'x-amz-target': z.literal('SageMaker.DescribeModelPackageGroup'),
    }),
  ),
  sValidator('json', DescribeModelPackageGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
