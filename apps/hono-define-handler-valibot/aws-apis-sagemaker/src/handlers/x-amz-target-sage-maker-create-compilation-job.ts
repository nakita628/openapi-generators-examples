import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateCompilationJobHandler } from '../routes'

export const xAmzTargetSageMakerCreateCompilationJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateCompilationJob',
  postXAmzTargetSageMakerCreateCompilationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
