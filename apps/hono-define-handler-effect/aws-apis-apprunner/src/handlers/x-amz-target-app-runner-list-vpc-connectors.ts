import { Hono } from 'hono'
import { postXAmzTargetAppRunnerListVpcConnectorsHandler } from '../routes'

export const xAmzTargetAppRunnerListVpcConnectorsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListVpcConnectors',
  postXAmzTargetAppRunnerListVpcConnectorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
