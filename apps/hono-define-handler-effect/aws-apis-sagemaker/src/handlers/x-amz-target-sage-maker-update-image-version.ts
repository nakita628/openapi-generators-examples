import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateImageVersionHandler } from '../routes'

export const xAmzTargetSageMakerUpdateImageVersionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateImageVersion',
  postXAmzTargetSageMakerUpdateImageVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
