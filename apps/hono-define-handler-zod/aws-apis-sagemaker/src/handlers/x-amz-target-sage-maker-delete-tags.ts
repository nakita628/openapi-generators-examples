import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteTagsHandler } from '../routes'

export const xAmzTargetSageMakerDeleteTagsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteTags',
  postXAmzTargetSageMakerDeleteTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
