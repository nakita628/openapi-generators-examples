import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DisableSagemakerServicecatalogPortfolioOutputSchema,
  DisableSagemakerServicecatalogPortfolioInputSchema,
} from '../components'

export const xAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio',
  describeRoute({
    operationId: 'DisableSagemakerServicecatalogPortfolio',
    description:
      'Disables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DisableSagemakerServicecatalogPortfolioOutputSchema),
          },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DisableSagemakerServicecatalogPortfolio'),
    }),
  ),
  validator('json', DisableSagemakerServicecatalogPortfolioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
