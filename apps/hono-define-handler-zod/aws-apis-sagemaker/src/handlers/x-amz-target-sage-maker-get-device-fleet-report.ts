import { Hono } from 'hono'
import { postXAmzTargetSageMakerGetDeviceFleetReportHandler } from '../routes'

export const xAmzTargetSageMakerGetDeviceFleetReportHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetDeviceFleetReport',
  postXAmzTargetSageMakerGetDeviceFleetReportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
