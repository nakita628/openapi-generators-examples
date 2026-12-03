import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bucketIntelligentTieringHandler = new Hono().get(
  '/:Bucket#intelligent-tiering',
  sValidator('param', type({ Bucket: 'string' })),
  sValidator(
    'query',
    type({
      'continuation-token?': 'string',
      'intelligent-tiering': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true'),
    }),
  ),
  sValidator('header', type({ 'x-amz-security-token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
