import { Hono } from 'hono'
import { postXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioHandler } from '../routes'

export const xAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio',
  postXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
