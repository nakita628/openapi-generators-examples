import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ billingAccount: z.string() })),
  validator(
    'query',
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  ),
  validator('json', EstimateCostScenarioForBillingAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
