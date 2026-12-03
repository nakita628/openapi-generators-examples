import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tagsArnHandler = new Hono().get(
  '/tags#arn',
  sValidator(
    'query',
    v.object({
      arn: v.pipe(
        v.string(),
        v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(1024),
      ),
    }),
  ),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
