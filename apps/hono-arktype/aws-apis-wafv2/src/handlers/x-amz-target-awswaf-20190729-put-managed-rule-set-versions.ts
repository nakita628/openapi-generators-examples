import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutManagedRuleSetVersionsRequestSchema } from '../components'

export const xAmzTargetAwswaf20190729PutManagedRuleSetVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions',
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
      'x-amz-target': "'AWSWAF_20190729.PutManagedRuleSetVersions'",
    }),
  ),
  sValidator('json', PutManagedRuleSetVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
