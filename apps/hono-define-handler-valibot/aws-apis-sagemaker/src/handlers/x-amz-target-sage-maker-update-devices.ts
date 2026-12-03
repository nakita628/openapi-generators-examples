import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateDevicesHandler } from '../routes'

export const xAmzTargetSageMakerUpdateDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateDevices',
  postXAmzTargetSageMakerUpdateDevicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
