import { Hono } from 'hono'
import { postXAmzTargetSageMakerRegisterDevicesHandler } from '../routes'

export const xAmzTargetSageMakerRegisterDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.RegisterDevices',
  postXAmzTargetSageMakerRegisterDevicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
