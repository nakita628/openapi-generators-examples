import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagKeySchema } from '../components'

export const tagsOperationUntagResourceHandler = new Hono().post(
  '/tags#operation=untag-resource',
  sValidator('query', v.object({ operation: v.literal('untag-resource') })),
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
      ResourceARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description('The resource ARN.'),
      ),
      TagKeys: v.pipe(
        v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
        v.description('The tag keys.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
