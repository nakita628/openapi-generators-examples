import { Hono } from 'hono'
import { postXAmzTargetSageMakerListStageDevicesHandler } from '../routes'

export const xAmzTargetSageMakerListStageDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListStageDevices',
  postXAmzTargetSageMakerListStageDevicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
