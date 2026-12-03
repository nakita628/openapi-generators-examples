import { Hono } from 'hono'
import { postXAmzTargetSageMakerListModelCardsHandler } from '../routes'

export const xAmzTargetSageMakerListModelCardsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelCards',
  postXAmzTargetSageMakerListModelCardsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
