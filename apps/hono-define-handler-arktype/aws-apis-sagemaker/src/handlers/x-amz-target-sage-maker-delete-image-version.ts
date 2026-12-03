import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteImageVersionHandler } from '../routes'

export const xAmzTargetSageMakerDeleteImageVersionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteImageVersion',
  postXAmzTargetSageMakerDeleteImageVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
