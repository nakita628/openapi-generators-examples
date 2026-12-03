import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateSqlInjectionMatchSetRequestSchema } from '../components'

export const xAmzTargetAwswaf20150824CreateSqlInjectionMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet',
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
      'x-amz-target': "'AWSWAF_20150824.CreateSqlInjectionMatchSet'",
    }),
  ),
  sValidator('json', CreateSqlInjectionMatchSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
