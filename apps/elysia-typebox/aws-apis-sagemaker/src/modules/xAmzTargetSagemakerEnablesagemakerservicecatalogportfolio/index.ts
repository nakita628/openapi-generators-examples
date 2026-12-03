import { Elysia } from 'elysia'
import {
  EnableSagemakerServicecatalogPortfolioInputSchema,
  EnableSagemakerServicecatalogPortfolioOutputSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerEnablesagemakerservicecatalogportfolioModel } from './model'

export const xAmzTargetSagemakerEnablesagemakerservicecatalogportfolio = new Elysia()
  .model({
    EnableSagemakerServicecatalogPortfolioInput: EnableSagemakerServicecatalogPortfolioInputSchema,
    EnableSagemakerServicecatalogPortfolioOutput:
      EnableSagemakerServicecatalogPortfolioOutputSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSagemakerEnablesagemakerservicecatalogportfolioModel.EnableSagemakerServicecatalogPortfolioHeaders,
      body: 'EnableSagemakerServicecatalogPortfolioInput',
      response: { 200: 'EnableSagemakerServicecatalogPortfolioOutput' },
      detail: {
        tags: [],
        description:
          'Enables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
        operationId: 'EnableSagemakerServicecatalogPortfolio',
      },
    },
  )
