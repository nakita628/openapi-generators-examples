import { Elysia } from 'elysia'
import {
  GetSagemakerServicecatalogPortfolioStatusInputSchema,
  GetSagemakerServicecatalogPortfolioStatusOutputSchema,
  SagemakerServicecatalogStatusSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerGetsagemakerservicecatalogportfoliostatusModel } from './model'

export const xAmzTargetSagemakerGetsagemakerservicecatalogportfoliostatus = new Elysia()
  .model({
    GetSagemakerServicecatalogPortfolioStatusInput:
      GetSagemakerServicecatalogPortfolioStatusInputSchema,
    GetSagemakerServicecatalogPortfolioStatusOutput:
      GetSagemakerServicecatalogPortfolioStatusOutputSchema,
    SagemakerServicecatalogStatus: SagemakerServicecatalogStatusSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSagemakerGetsagemakerservicecatalogportfoliostatusModel.GetSagemakerServicecatalogPortfolioStatusHeaders,
      body: 'GetSagemakerServicecatalogPortfolioStatusInput',
      response: { 200: 'GetSagemakerServicecatalogPortfolioStatusOutput' },
      detail: {
        tags: [],
        description:
          'Gets the status of Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
        operationId: 'GetSagemakerServicecatalogPortfolioStatus',
      },
    },
  )
