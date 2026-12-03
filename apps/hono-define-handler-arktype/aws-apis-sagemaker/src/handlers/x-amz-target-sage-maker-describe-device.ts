import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeDeviceHandler } from '../routes'

export const xAmzTargetSageMakerDescribeDeviceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeDevice',
  postXAmzTargetSageMakerDescribeDeviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
