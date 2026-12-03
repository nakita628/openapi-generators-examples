import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bucketAnalyticsHandler = new Hono().get(
  '/:Bucket#analytics',
  sValidator('param', z.object({ Bucket: z.string() })),
  sValidator(
    'query',
    z.object({
      'continuation-token': z.string().exactOptional(),
      analytics: z.stringbool().pipe(z.literal(true)),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-expected-bucket-owner': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
