import { Hono } from 'hono'
import { postXAmzTargetSageMakerAddTagsHandler } from '../routes'

export const xAmzTargetSageMakerAddTagsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.AddTags',
  postXAmzTargetSageMakerAddTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
