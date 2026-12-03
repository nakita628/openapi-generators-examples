import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetRegexMatchSetRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128GetRegexMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetRegexMatchSet',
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
      'x-amz-target': "'AWSWAF_Regional_20161128.GetRegexMatchSet'",
    }),
  ),
  sValidator('json', GetRegexMatchSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
