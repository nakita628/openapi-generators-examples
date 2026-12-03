import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateRegexMatchSetRequestSchema } from '../components'

export const xAmzTargetAwswaf20150824UpdateRegexMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet',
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
      'x-amz-target': "'AWSWAF_20150824.UpdateRegexMatchSet'",
    }),
  ),
  sValidator('json', UpdateRegexMatchSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
