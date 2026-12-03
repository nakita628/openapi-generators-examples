import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bucketIntelligentTieringHandler = new Hono().get(
  '/:Bucket#intelligent-tiering',
  sValidator('param', z.object({ Bucket: z.string() })),
  sValidator(
    'query',
    z.object({
      'continuation-token': z.string().exactOptional(),
      'intelligent-tiering': z.stringbool().pipe(z.literal(true)),
    }),
  ),
  sValidator('header', z.object({ 'x-amz-security-token': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
