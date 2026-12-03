import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagKeySchema } from '../components'

export const tagsOperationUntagResourceHandler = new Hono().post(
  '/tags#operation=untag-resource',
  sValidator('query', type({ operation: "'untag-resource'" })),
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
        .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The resource ARN.'),
      TagKeys: type(type(TagKeySchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The tag keys.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
