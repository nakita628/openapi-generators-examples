import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EstimateCostScenarioForBillingAccountRequestSchema,
  EstimateCostScenarioForBillingAccountResponseSchema,
} from '../components'

export const v1betaHandler = new Hono().post(
  '/v1beta/:billingAccount:estimateCostScenario',
  describeRoute({
    description:
      'Use custom pricing in the estimate, using a `CostScenario` with a defined `billingAccount`.',
    operationId: 'cloudbilling.billingAccounts.estimateCostScenario',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(EstimateCostScenarioForBillingAccountResponseSchema),
          },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-billing'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-billing'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-billing.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-billing.readonly'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
      },
    ],
    tags: ['billingAccounts'],
  }),
  validator('param', type({ billingAccount: 'string' })),
  validator(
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
  validator('json', EstimateCostScenarioForBillingAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
