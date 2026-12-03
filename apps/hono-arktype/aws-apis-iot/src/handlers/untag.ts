import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagKeySchema } from '../components'

export const untagHandler = new Hono().post(
  '/untag',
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
      resourceArn: type('string').describe('The ARN of the resource.'),
      tagKeys: type(TagKeySchema)
        .array()
        .describe('A list of the keys of the tags to be removed from the resource.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
