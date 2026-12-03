import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeDeviceFleetHandler } from '../routes'

export const xAmzTargetSageMakerDescribeDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeDeviceFleet',
  postXAmzTargetSageMakerDescribeDeviceFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
