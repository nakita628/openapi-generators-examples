import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MetricStreamNameSchema } from '../components'

export const actionStartMetricStreamsHandler = new Hono()
  .get(
    '/#Action=StartMetricStreams',
    sValidator(
      'query',
      z.object({
        Names: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MetricStreamNameSchema),
        ),
        Action: z.literal('StartMetricStreams'),
        Version: z.literal('2010-08-01'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=StartMetricStreams',
    sValidator(
      'query',
      z.object({ Action: z.literal('StartMetricStreams'), Version: z.literal('2010-08-01') }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
