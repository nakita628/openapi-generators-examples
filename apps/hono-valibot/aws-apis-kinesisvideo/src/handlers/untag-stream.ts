import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagKeySchema } from '../components'

export const untagStreamHandler = new Hono().post(
  '/untagStream',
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
      StreamARN: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
          ),
        ),
      ),
      StreamName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the stream that you want to remove tags from.'),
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
