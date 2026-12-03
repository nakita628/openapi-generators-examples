import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagKeySchema } from '../components'

export const untagResourceHandler = new Hono().post(
  '/UntagResource',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      ResourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
        .describe('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
      TagKeys: type(type(TagKeySchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
