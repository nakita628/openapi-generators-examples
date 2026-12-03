import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateActionHandler } from '../routes'

export const xAmzTargetSageMakerCreateActionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateAction',
  postXAmzTargetSageMakerCreateActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
