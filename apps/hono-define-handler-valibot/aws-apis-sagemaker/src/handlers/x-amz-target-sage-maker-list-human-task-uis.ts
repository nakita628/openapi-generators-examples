import { Hono } from 'hono'
import { postXAmzTargetSageMakerListHumanTaskUisHandler } from '../routes'

export const xAmzTargetSageMakerListHumanTaskUisHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHumanTaskUis',
  postXAmzTargetSageMakerListHumanTaskUisHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
