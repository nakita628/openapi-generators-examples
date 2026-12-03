import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDeleteVpcConnectorHandler } from '../routes'

export const xAmzTargetAppRunnerDeleteVpcConnectorHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteVpcConnector',
  postXAmzTargetAppRunnerDeleteVpcConnectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
