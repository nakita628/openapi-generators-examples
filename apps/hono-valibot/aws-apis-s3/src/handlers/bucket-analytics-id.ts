import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bucketAnalyticsIdHandler = new Hono()
  .get(
    '/:Bucket#analytics&id',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        id: v.string(),
        analytics: v.pipe(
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
    '/:Bucket#analytics&id',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        id: v.string(),
        analytics: v.pipe(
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
  .delete(
    '/:Bucket#analytics&id',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.object({
        id: v.string(),
        analytics: v.pipe(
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
