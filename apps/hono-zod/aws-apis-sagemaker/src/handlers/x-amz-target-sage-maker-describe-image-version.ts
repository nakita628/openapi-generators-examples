import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeImageVersionRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeImageVersionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeImageVersion',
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
      'x-amz-target': z.literal('SageMaker.DescribeImageVersion'),
    }),
  ),
  sValidator('json', DescribeImageVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
