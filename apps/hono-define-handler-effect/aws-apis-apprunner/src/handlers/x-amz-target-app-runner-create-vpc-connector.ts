import { Hono } from 'hono'
import { postXAmzTargetAppRunnerCreateVpcConnectorHandler } from '../routes'

export const xAmzTargetAppRunnerCreateVpcConnectorHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateVpcConnector',
  postXAmzTargetAppRunnerCreateVpcConnectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
