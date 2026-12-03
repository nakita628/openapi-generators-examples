import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagKeySchema } from '../components'

export const untagHandler = new Hono().post(
  '/untag',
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
      resourceArn: v.pipe(v.string(), v.description('The ARN of the resource.')),
      tagKeys: v.pipe(
        v.array(TagKeySchema),
        v.description('A list of the keys of the tags to be removed from the resource.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
