import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateDeviceFleetHandler } from '../routes'

export const xAmzTargetSageMakerCreateDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateDeviceFleet',
  postXAmzTargetSageMakerCreateDeviceFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
