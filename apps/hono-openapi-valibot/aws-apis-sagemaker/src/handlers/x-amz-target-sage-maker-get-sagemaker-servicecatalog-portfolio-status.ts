import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GetSagemakerServicecatalogPortfolioStatusOutputSchema,
  GetSagemakerServicecatalogPortfolioStatusInputSchema,
} from '../components'

export const xAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus',
  describeRoute({
    operationId: 'GetSagemakerServicecatalogPortfolioStatus',
    description:
      'Gets the status of Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(GetSagemakerServicecatalogPortfolioStatusOutputSchema),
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
      'x-amz-target': v.literal('SageMaker.GetSagemakerServicecatalogPortfolioStatus'),
    }),
  ),
  validator('json', GetSagemakerServicecatalogPortfolioStatusInputSchema),
  (c) => { throw new Error('Not implemented') },
)
