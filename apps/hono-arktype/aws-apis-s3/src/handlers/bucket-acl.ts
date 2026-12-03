import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bucketAclHandler = new Hono()
  .get(
    '/:Bucket#acl',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        acl: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({ 'x-amz-security-token?': 'string', 'x-amz-expected-bucket-owner?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#acl',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        acl: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-acl?': "'private' | 'public-read' | 'public-read-write' | 'authenticated-read'",
        'content-md5?': 'string',
        'x-amz-sdk-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
        'x-amz-grant-full-control?': 'string',
        'x-amz-grant-read?': 'string',
        'x-amz-grant-read-acp?': 'string',
        'x-amz-grant-write?': 'string',
        'x-amz-grant-write-acp?': 'string',
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
