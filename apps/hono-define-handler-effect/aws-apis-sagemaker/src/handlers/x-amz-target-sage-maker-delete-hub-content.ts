import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteHubContentHandler } from '../routes'

export const xAmzTargetSageMakerDeleteHubContentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteHubContent',
  postXAmzTargetSageMakerDeleteHubContentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
