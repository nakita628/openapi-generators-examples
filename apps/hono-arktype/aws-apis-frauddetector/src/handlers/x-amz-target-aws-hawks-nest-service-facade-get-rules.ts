import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetRulesRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeGetRulesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetRules',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'AWSHawksNestServiceFacade.GetRules'",
    }),
  ),
  sValidator('json', GetRulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
