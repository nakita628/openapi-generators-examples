import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EstimateCostScenarioForBillingAccountRequestSchema } from '../components'

export const v1betaHandler = new Hono().post(
  '/v1beta/:billingAccount:estimateCostScenario',
  sValidator('param', type({ billingAccount: 'string' })),
  sValidator(
    'query',
    type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    }),
  ),
  sValidator('json', EstimateCostScenarioForBillingAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
