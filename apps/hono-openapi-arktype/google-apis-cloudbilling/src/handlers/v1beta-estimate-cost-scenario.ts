import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EstimateCostScenarioWithListPriceRequestSchema,
  EstimateCostScenarioWithListPriceResponseSchema,
} from '../components'

export const v1betaEstimateCostScenarioHandler = new Hono().post(
  '/v1beta:estimateCostScenario',
  describeRoute({
    description: 'Estimate list prices using a `CostScenario` without a defined `billingAccount`.',
    operationId: 'cloudbilling.estimateCostScenario',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(EstimateCostScenarioWithListPriceResponseSchema) },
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
    tags: ['v1beta'],
  }),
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
  validator('json', EstimateCostScenarioWithListPriceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
