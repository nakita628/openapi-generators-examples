import { Hono } from 'hono'
import { postXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusHandler } from '../routes'

export const xAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus',
  postXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
