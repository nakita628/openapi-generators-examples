import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeModelCardExportJobHandler } from '../routes'

export const xAmzTargetSageMakerDescribeModelCardExportJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelCardExportJob',
  postXAmzTargetSageMakerDescribeModelCardExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
