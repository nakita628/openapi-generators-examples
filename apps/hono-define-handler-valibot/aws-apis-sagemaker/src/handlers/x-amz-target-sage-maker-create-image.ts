import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateImageHandler } from '../routes'

export const xAmzTargetSageMakerCreateImageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateImage',
  postXAmzTargetSageMakerCreateImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
