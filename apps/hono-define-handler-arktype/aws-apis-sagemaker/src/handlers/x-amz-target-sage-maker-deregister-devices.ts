import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeregisterDevicesHandler } from '../routes'

export const xAmzTargetSageMakerDeregisterDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeregisterDevices',
  postXAmzTargetSageMakerDeregisterDevicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
