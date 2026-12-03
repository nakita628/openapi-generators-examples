import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EnableSagemakerServicecatalogPortfolioOutputSchema,
  EnableSagemakerServicecatalogPortfolioInputSchema,
} from '../components'

export const xAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio',
  describeRoute({
    operationId: 'EnableSagemakerServicecatalogPortfolio',
    description:
      'Enables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(EnableSagemakerServicecatalogPortfolioOutputSchema),
          },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.EnableSagemakerServicecatalogPortfolio'),
    }),
  ),
  validator('json', EnableSagemakerServicecatalogPortfolioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
