import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.EnableSagemakerServicecatalogPortfolio'",
    }),
  ),
  validator('json', EnableSagemakerServicecatalogPortfolioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
