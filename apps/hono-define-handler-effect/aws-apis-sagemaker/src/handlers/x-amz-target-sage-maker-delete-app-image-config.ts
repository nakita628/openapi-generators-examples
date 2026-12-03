import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteAppImageConfigHandler } from '../routes'

export const xAmzTargetSageMakerDeleteAppImageConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteAppImageConfig',
  postXAmzTargetSageMakerDeleteAppImageConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
