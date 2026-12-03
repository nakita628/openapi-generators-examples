import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateAppImageConfigHandler } from '../routes'

export const xAmzTargetSageMakerCreateAppImageConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateAppImageConfig',
  postXAmzTargetSageMakerCreateAppImageConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
