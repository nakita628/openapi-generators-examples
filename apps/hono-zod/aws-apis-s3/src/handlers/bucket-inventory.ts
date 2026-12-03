import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bucketInventoryHandler = new Hono().get(
  '/:Bucket#inventory',
  sValidator('param', z.object({ Bucket: z.string() })),
  sValidator(
    'query',
    z.object({
      'continuation-token': z.string().exactOptional(),
      inventory: z.stringbool().pipe(z.literal(true)),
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
