import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const untagHandler = new Hono().post(
  '/untag/:resourceArn',
  sValidator('param', v.object({ resourceArn: v.string() })),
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
  sValidator(
    'json',
    v.object({
      TagKeyList: v.pipe(
        v.array(StringSchema),
        v.description('A list of keys to identify which key-value tags to remove from a resource.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
