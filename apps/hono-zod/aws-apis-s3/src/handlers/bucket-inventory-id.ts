import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bucketInventoryIdHandler = new Hono()
  .get(
    '/:Bucket#inventory&id',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator(
      'query',
      z.object({ id: z.string(), inventory: z.stringbool().pipe(z.literal(true)) }),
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
  .put(
    '/:Bucket#inventory&id',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator(
      'query',
      z.object({ id: z.string(), inventory: z.stringbool().pipe(z.literal(true)) }),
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
  .delete(
    '/:Bucket#inventory&id',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator(
      'query',
      z.object({ id: z.string(), inventory: z.stringbool().pipe(z.literal(true)) }),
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
