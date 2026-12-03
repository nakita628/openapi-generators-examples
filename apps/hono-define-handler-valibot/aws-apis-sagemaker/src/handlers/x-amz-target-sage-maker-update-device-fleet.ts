import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateDeviceFleetHandler } from '../routes'

export const xAmzTargetSageMakerUpdateDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateDeviceFleet',
  postXAmzTargetSageMakerUpdateDeviceFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
