import { Hono } from 'hono'
import { postXAmzTargetSageMakerImportHubContentHandler } from '../routes'

export const xAmzTargetSageMakerImportHubContentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ImportHubContent',
  postXAmzTargetSageMakerImportHubContentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
