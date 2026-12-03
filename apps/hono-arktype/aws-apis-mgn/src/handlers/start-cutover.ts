import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SourceServerIDSchema, TagValueSchema } from '../components'

export const startCutoverHandler = new Hono().post(
  '/StartCutover',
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
      sourceServerIDs: type(type(SourceServerIDSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe('Start Cutover by Source Server IDs.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Start Cutover by Tags.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
