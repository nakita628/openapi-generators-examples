import { Hono } from 'hono'
import { postXAmzTargetSageMakerListImagesHandler } from '../routes'

export const xAmzTargetSageMakerListImagesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListImages',
  postXAmzTargetSageMakerListImagesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
