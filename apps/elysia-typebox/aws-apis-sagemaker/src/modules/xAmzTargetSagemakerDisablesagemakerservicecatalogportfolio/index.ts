import { Elysia } from 'elysia'
import {
  DisableSagemakerServicecatalogPortfolioInputSchema,
  DisableSagemakerServicecatalogPortfolioOutputSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDisablesagemakerservicecatalogportfolioModel } from './model'

export const xAmzTargetSagemakerDisablesagemakerservicecatalogportfolio = new Elysia()
  .model({
    DisableSagemakerServicecatalogPortfolioInput:
      DisableSagemakerServicecatalogPortfolioInputSchema,
    DisableSagemakerServicecatalogPortfolioOutput:
      DisableSagemakerServicecatalogPortfolioOutputSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSagemakerDisablesagemakerservicecatalogportfolioModel.DisableSagemakerServicecatalogPortfolioHeaders,
      body: 'DisableSagemakerServicecatalogPortfolioInput',
      response: { 200: 'DisableSagemakerServicecatalogPortfolioOutput' },
      detail: {
        tags: [],
        description:
          'Disables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
        operationId: 'DisableSagemakerServicecatalogPortfolio',
      },
    },
  )
