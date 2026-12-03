import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getChannelHandler = new Hono().post(
  '/GetChannel',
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
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('ARN of the channel for which the configuration is to be retrieved.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
