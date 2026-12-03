import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bucketMetricsIdHandler = new Hono()
  .get(
    '/:Bucket#metrics&id',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        id: 'string',
        metrics: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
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
    '/:Bucket#metrics&id',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        id: 'string',
        metrics: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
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
  .delete(
    '/:Bucket#metrics&id',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        id: 'string',
        metrics: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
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
