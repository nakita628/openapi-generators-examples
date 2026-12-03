import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.GetSagemakerServicecatalogPortfolioStatus'),
    }),
  ),
  validator('json', GetSagemakerServicecatalogPortfolioStatusInputSchema),
  (c) => { throw new Error('Not implemented') },
)
