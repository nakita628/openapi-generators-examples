import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bucketIntelligentTieringIdHandler = new Hono()
  .get(
    '/:Bucket#intelligent-tiering&id',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        id: v.string(),
        'intelligent-tiering': v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-amz-security-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#intelligent-tiering&id',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        id: v.string(),
        'intelligent-tiering': v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-amz-security-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket#intelligent-tiering&id',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        id: v.string(),
        'intelligent-tiering': v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-amz-security-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
