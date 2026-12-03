import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StreamKeyArnSchema } from '../components'

export const batchGetStreamKeyHandler = new Hono().post(
  '/BatchGetStreamKey',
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
      arns: type(type(StreamKeyArnSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Array of ARNs, one per stream key.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
