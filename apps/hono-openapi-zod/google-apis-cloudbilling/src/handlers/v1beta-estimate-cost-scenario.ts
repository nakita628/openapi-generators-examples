import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('json', EstimateCostScenarioWithListPriceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
