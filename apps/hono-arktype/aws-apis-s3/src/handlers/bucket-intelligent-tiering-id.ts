import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bucketIntelligentTieringIdHandler = new Hono()
  .get(
    '/:Bucket#intelligent-tiering&id',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        id: 'string',
        'intelligent-tiering': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator('header', type({ 'x-amz-security-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#intelligent-tiering&id',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        id: 'string',
        'intelligent-tiering': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator('header', type({ 'x-amz-security-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket#intelligent-tiering&id',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        id: 'string',
        'intelligent-tiering': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator('header', type({ 'x-amz-security-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
