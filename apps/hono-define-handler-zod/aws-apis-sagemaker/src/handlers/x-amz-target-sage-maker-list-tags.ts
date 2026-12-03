import { Hono } from 'hono'
import { postXAmzTargetSageMakerListTagsHandler } from '../routes'

export const xAmzTargetSageMakerListTagsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTags',
  postXAmzTargetSageMakerListTagsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
