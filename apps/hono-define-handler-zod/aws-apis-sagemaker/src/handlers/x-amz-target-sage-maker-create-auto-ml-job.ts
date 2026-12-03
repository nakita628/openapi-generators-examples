import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateAutoMLJobHandler } from '../routes'

export const xAmzTargetSageMakerCreateAutoMlJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateAutoMLJob',
  postXAmzTargetSageMakerCreateAutoMLJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
