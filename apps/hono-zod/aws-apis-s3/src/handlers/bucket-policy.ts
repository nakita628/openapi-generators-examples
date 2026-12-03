import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bucketPolicyHandler = new Hono()
  .get(
    '/:Bucket#policy',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator('query', z.object({ policy: z.stringbool().pipe(z.literal(true)) })),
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
    '/:Bucket#policy',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator('query', z.object({ policy: z.stringbool().pipe(z.literal(true)) })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'content-md5': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-confirm-remove-self-bucket-access': z.stringbool().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket#policy',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator('query', z.object({ policy: z.stringbool().pipe(z.literal(true)) })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
