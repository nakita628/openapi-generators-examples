import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bucketAclHandler = new Hono()
  .get(
    '/:Bucket#acl',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        acl: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#acl',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        acl: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-acl': v.picklist([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
          ]),
          'content-md5': v.string(),
          'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          'x-amz-grant-full-control': v.string(),
          'x-amz-grant-read': v.string(),
          'x-amz-grant-read-acp': v.string(),
          'x-amz-grant-write': v.string(),
          'x-amz-grant-write-acp': v.string(),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
