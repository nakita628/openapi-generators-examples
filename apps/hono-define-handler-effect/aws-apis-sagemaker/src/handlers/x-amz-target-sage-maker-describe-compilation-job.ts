import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeCompilationJobHandler } from '../routes'

export const xAmzTargetSageMakerDescribeCompilationJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeCompilationJob',
  postXAmzTargetSageMakerDescribeCompilationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
