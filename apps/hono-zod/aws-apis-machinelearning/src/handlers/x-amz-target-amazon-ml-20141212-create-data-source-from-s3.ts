import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateDataSourceFromS3InputSchema } from '../components'

export const xAmzTargetAmazonMl20141212CreateDataSourceFromS3Handler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3',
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
      'x-amz-target': z.literal('AmazonML_20141212.CreateDataSourceFromS3'),
    }),
  ),
  sValidator('json', CreateDataSourceFromS3InputSchema),
  (c) => { throw new Error('Not implemented') },
)
