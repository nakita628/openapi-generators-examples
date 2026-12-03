import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateAutoMLJobV2Handler } from '../routes'

export const xAmzTargetSageMakerCreateAutoMlJobV2Handler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateAutoMLJobV2',
  postXAmzTargetSageMakerCreateAutoMLJobV2Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
