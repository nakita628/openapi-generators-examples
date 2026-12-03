import { Hono } from 'hono'
import { postXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioHandler } from '../routes'

export const xAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio',
  postXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
