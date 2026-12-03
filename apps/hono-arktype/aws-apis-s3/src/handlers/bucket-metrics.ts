import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bucketMetricsHandler = new Hono().get(
  '/:Bucket#metrics',
  sValidator('param', type({ Bucket: 'string' })),
  sValidator(
    'query',
    type({
      'continuation-token?': 'string',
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
