import { Hono } from 'hono'
import { postXAmzTargetSageMakerListDeviceFleetsHandler } from '../routes'

export const xAmzTargetSageMakerListDeviceFleetsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListDeviceFleets',
  postXAmzTargetSageMakerListDeviceFleetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
