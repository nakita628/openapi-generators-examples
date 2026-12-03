import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateSpaceHandler } from '../routes'

export const xAmzTargetSageMakerCreateSpaceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateSpace',
  postXAmzTargetSageMakerCreateSpaceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
