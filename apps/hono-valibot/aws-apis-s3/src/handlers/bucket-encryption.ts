import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bucketEncryptionHandler = new Hono()
  .get(
    '/:Bucket#encryption',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        encryption: v.pipe(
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
    '/:Bucket#encryption',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        encryption: v.pipe(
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
          'content-md5': v.string(),
          'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket#encryption',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        encryption: v.pipe(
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
