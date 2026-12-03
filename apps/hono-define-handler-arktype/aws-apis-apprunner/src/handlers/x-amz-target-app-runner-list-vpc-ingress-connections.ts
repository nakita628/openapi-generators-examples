import { Hono } from 'hono'
import { postXAmzTargetAppRunnerListVpcIngressConnectionsHandler } from '../routes'

export const xAmzTargetAppRunnerListVpcIngressConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListVpcIngressConnections',
  postXAmzTargetAppRunnerListVpcIngressConnectionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
