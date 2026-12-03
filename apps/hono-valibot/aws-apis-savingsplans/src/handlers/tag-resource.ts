import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagValueSchema } from '../components'

export const tagResourceHandler = new Hono().post(
  '/TagResource',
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
      resourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
          ),
        ),
        v.description('The Amazon Resource Name (ARN) of the resource.'),
      ),
      tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
