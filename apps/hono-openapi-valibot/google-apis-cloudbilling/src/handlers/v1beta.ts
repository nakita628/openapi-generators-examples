import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ billingAccount: v.string() })),
  validator(
    'query',
    v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
  ),
  validator('json', EstimateCostScenarioForBillingAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
