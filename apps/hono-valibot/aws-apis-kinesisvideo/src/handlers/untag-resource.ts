import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagKeySchema } from '../components'

export const untagResourceHandler = new Hono().post(
  '/UntagResource',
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
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
        ),
      ),
      TagKeyList: v.pipe(
        v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
        v.description('A list of the keys of the tags that you want to remove.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
