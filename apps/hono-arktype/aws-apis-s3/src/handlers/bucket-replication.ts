import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bucketReplicationHandler = new Hono()
  .get(
    '/:Bucket#replication',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        replication: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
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
    '/:Bucket#replication',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        replication: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'content-md5?': 'string',
        'x-amz-sdk-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
        'x-amz-bucket-object-lock-token?': 'string',
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket#replication',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        replication: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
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
