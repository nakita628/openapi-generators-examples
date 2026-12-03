import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateModelCardExportJobHandler } from '../routes'

export const xAmzTargetSageMakerCreateModelCardExportJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelCardExportJob',
  postXAmzTargetSageMakerCreateModelCardExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
