import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateAppHandler } from '../routes'

export const xAmzTargetSageMakerCreateAppHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateApp',
  postXAmzTargetSageMakerCreateAppHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
