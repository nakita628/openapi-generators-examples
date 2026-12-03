import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteDeviceFleetHandler } from '../routes'

export const xAmzTargetSageMakerDeleteDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteDeviceFleet',
  postXAmzTargetSageMakerDeleteDeviceFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
