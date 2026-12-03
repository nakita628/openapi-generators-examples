import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const untagHandler = new Hono().post(
  '/untag/:resourceArn',
  sValidator('param', type({ resourceArn: 'string' })),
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
      TagKeyList: type(StringSchema)
        .array()
        .describe('A list of keys to identify which key-value tags to remove from a resource.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
