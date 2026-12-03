import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListRegexMatchSetsRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128ListRegexMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListRegexMatchSets',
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
      'x-amz-target': "'AWSWAF_Regional_20161128.ListRegexMatchSets'",
    }),
  ),
  sValidator('json', ListRegexMatchSetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
