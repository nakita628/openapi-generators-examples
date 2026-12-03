import { Hono } from 'hono'
import { postXAmzTargetAppRunnerCreateVpcIngressConnectionHandler } from '../routes'

export const xAmzTargetAppRunnerCreateVpcIngressConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateVpcIngressConnection',
  postXAmzTargetAppRunnerCreateVpcIngressConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
