import { Hono } from 'hono'
import { postXAmzTargetSageMakerGetSearchSuggestionsHandler } from '../routes'

export const xAmzTargetSageMakerGetSearchSuggestionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetSearchSuggestions',
  postXAmzTargetSageMakerGetSearchSuggestionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
