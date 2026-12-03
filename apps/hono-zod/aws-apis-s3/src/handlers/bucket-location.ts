import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bucketLocationHandler = new Hono().get(
  '/:Bucket#location',
  sValidator('param', z.object({ Bucket: z.string() })),
  sValidator('query', z.object({ location: z.stringbool().pipe(z.literal(true)) })),
  sValidator(
    'header',
    z.object({
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-expected-bucket-owner': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
