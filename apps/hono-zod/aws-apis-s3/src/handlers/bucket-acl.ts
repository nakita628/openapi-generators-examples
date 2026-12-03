import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bucketAclHandler = new Hono()
  .get(
    '/:Bucket#acl',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator('query', z.object({ acl: z.stringbool().pipe(z.literal(true)) })),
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
    '/:Bucket#acl',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator('query', z.object({ acl: z.stringbool().pipe(z.literal(true)) })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-acl': z
          .enum(['private', 'public-read', 'public-read-write', 'authenticated-read'])
          .exactOptional(),
        'content-md5': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-grant-full-control': z.string().exactOptional(),
        'x-amz-grant-read': z.string().exactOptional(),
        'x-amz-grant-read-acp': z.string().exactOptional(),
        'x-amz-grant-write': z.string().exactOptional(),
        'x-amz-grant-write-acp': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
