import { Hono } from 'hono'
import { postXAmzTargetSageMakerListDevicesHandler } from '../routes'

export const xAmzTargetSageMakerListDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListDevices',
  postXAmzTargetSageMakerListDevicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
